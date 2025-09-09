pipeline {
    agent any

    environment {
        // 브랜치별로 경로나 설정 분리
        BACKEND_IMAGE = "moha-backend"
        DB_PORT = "5432"
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: "${env.BRANCH_NAME}",
                    url: 'https://lab.ssafy.com/s13-bigdata-recom-sub1/S13P21A105.git',
                    credentialsId: 'gitlab_person'
            }
        }

        // 백엔드 깃 이벤트 트리거로 배포
        stage('Deploy Backend Container') {
            steps {
                withCredentials([
                    usernamePassword(credentialsId: 'moha-credentials',
                                     usernameVariable: 'DB_USER',
                                     passwordVariable: 'DB_PASSWORD'),
                    string(credentialsId: (env.BRANCH_NAME == "backend-main") ? "db-name-prod" : "db-name-dev",
                           variable: 'DB_NAME'),
                    string(credentialsId: 'db-url', variable: 'DB_URL')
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
                                -e DB_USER=$DB_USER \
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
            echo " ${env.BRANCH_NAME} container build success"
        }
        failure {
            echo " ${env.BRANCH_NAME} container build fail"
        }
    }
}