
pipeline {
    agent any

    stages {

        stage('Git Checkout') {
            steps {
                echo 'Downloading PhonePe source code from GitHub'

                git branch: 'main',
                    url: 'https://github.com/poonamumare05-lang/phonepe-app.git'
            }
        }

        stage('Build') {
            steps {
                echo 'Building PhonePe Application'

                sh '''
                    ls -la
                    test -f index.html
                    test -f style.css
                    test -f script.js
                '''
            }
        }

        stage('Install Apache') {
            steps {
                echo 'Checking Apache Web Server'

                sh '''
                    sudo apt-get update
                    sudo apt-get install apache2 -y
                    sudo systemctl enable apache2
                    sudo systemctl start apache2
                '''
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying PhonePe Application'

                sh '''
                    sudo cp index.html style.css script.js /var/www/html/
                    sudo chown -R www-data:www-data /var/www/html/
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    curl -f http://localhost/index.html
                '''

                echo 'PhonePe Application Deployed Successfully!'
            }
        }
    }

    post {
        success {
            echo 'PhonePe deployment SUCCESS!'
        }

        failure {
            echo 'PhonePe deployment FAILED!'
        }
    }
}
