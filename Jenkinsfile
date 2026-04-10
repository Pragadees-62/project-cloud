pipeline {
    agent any

    environment {
        // AWS / ECR configuration — set these in Jenkins credentials/env
        AWS_REGION      = "${env.AWS_REGION ?: 'us-east-1'}"
        AWS_ACCOUNT_ID  = "${env.AWS_ACCOUNT_ID}"
        ECR_REPO        = "${env.AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/service-health-dashboard"
        IMAGE_TAG       = "${env.BUILD_NUMBER ?: 'latest'}"
        FULL_IMAGE      = "${ECR_REPO}:${IMAGE_TAG}"
    }

    stages {

        stage('Clone Repository') {
            steps {
                echo "Cloning repository..."
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo "Installing Node.js dependencies..."
                dir('backend') {
                    sh 'npm install'
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                echo "Building Docker image: ${FULL_IMAGE}"
                sh "docker build -t ${FULL_IMAGE} ."
                // Also tag as latest
                sh "docker tag ${FULL_IMAGE} ${ECR_REPO}:latest"
            }
        }

        stage('Push Docker Image to ECR') {
            steps {
                echo "Authenticating with AWS ECR..."
                sh """
                    aws ecr get-login-password --region ${AWS_REGION} \
                    | docker login --username AWS --password-stdin ${ECR_REPO}
                """
                echo "Pushing image to ECR..."
                sh "docker push ${FULL_IMAGE}"
                sh "docker push ${ECR_REPO}:latest"
            }
        }

        stage('Deploy') {
            steps {
                echo "Deploying to ECS..."
                // Update the ECS service to use the new image
                sh """
                    aws ecs update-service \
                        --cluster service-health-cluster \
                        --service service-health-dashboard \
                        --force-new-deployment \
                        --region ${AWS_REGION}
                """
                echo "Deployment triggered. ECS will pull the latest image."
            }
        }
    }

    post {
        success {
            echo "Pipeline completed successfully. Image: ${FULL_IMAGE}"
        }
        failure {
            echo "Pipeline failed. Check logs above for details."
        }
        always {
            // Clean up local Docker images to save disk space
            sh "docker rmi ${FULL_IMAGE} || exit 0"
        }
    }
}
