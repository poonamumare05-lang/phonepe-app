
pipeline {
    agent any

    stages {

        stage('Git Checkout') {
            steps {
                echo 'Downloading PhonePe source code'
                git branch: 'main',
                    url: 'https://github.com/poonamumare05-lang/phonepe-app.git'
            }
        }

        stage('Build') {
            steps {
                echo 'Checking PhonePe application files'
                sh '''
                    ls -la
                    test -f index.html
                    test -f style.css
                    test -f script.js
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    cp -r ./* /var/lib/jenkins/phonepe-app/
                    echo "Application deployed"
                '''
            }
        }

        stage('Start Python Server') {
            steps {
                sh '''
                    sudo /usr/bin/systemctl restart phonepe-app
                    sleep 3
                    curl -f http://localhost:8081/index.html
                '''
            }
        }
    }

    post {
        success {
            echo 'PhonePe deployment SUCCESSFUL!'
        }

        failure {
            echo 'PhonePe deployment FAILED!'
        }
    }
}
