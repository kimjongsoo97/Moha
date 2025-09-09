pipeline {
    agent any

    environment {
        BACKEND_IMAGE = "moha-backend"
        DB_PORT = "5432"
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: "${env.BRANCH_NAME}",
                    url: 'https://lab.ssafy.com/s13-bigdata-recom-sub1/S13P21A105.git',
                    credentialsId: 'gitlab-token'
            }
        }

        stage('Build Backend Image') {
            steps {
                sh """
                    docker build -t ${BACKEND_IMAGE}:${env.BRANCH_NAME} ./backend
                """
            }
        }

        stage('Deploy Backend Container') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'DB_USER',
                        usernameVariable: 'DB_USERNAME',
                        passwordVariable: 'DB_PASSWORD'
                    ),
                    string(
                        credentialsId: (env.BRANCH_NAME == "backend-main") ? "DB_PROD_NAME" : "DB_DEV_NAME",
                        variable: 'DB_NAME'
                    ),
                    string(credentialsId: 'DB_URL', variable: 'DB_URL')
                ]) {
                    script {
                        def containerName = "moha-backend-${env.BRANCH_NAME}"
                        def port = (env.BRANCH_NAME == "backend-main") ? "8080:8080" : "8081:8080"

                        sh """
                            docker rm -f ${containerName} || true
                            docker run -d -p ${port} \
                                -e DB_URL=$DB_URL \
                                -e DB_PORT=$DB_PORT \
                                -e DB_NAME=$DB_NAME \
                                -e DB_USERNAME=$DB_USERNAME \
                                -e DB_PASSWORD=$DB_PASSWORD \
                                --name ${containerName} ${BACKEND_IMAGE}:${env.BRANCH_NAME}
                        """
                    }
                }
            }
        }
    }

    post {
        success {
            echo "${env.BRANCH_NAME} container build success"
        }
        failure {
            echo "${env.BRANCH_NAME} container build fail"
        }
    }
}
