
pipeline {
    agent any

    environment {
        IMAGE_NAME = 'careconnect'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} .'
            }
        }

        stage('Verify Docker Image') {
            steps {
                sh 'docker images ${IMAGE_NAME}'
            }
        }
    }

    post {
        success {
            echo 'CareConnect Docker image built successfully!'
        }
        failure {
            echo 'CareConnect pipeline failed!'
        }
    }
}
