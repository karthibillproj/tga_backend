# Serverless, AWS, NestJS, GraphQL and DynamoDB starter

<p>
<a href="https://github.com/hardyscc/aws-nestjs-starter/actions"><img src="https://github.com/hardyscc/aws-nestjs-starter/workflows/Node.js%20CI/badge.svg" alt="CI"></a>
<a href="https://sonarcloud.io/dashboard?id=hardyscc_aws-nestjs-starter"><img src="https://sonarcloud.io/api/project_badges/measure?project=hardyscc_aws-nestjs-starter&metric=alert_status" alt="Alert Status"></a>
<a href="https://sonarcloud.io/component_measures?id=hardyscc_aws-nestjs-starter&metric=coverage&view=list"><img src="https://sonarcloud.io/api/project_badges/measure?project=hardyscc_aws-nestjs-starter&metric=coverage" alt="Coverage"></a>
<a href="https://sonarcloud.io/project/issues?id=hardyscc_aws-nestjs-starter&resolved=false"><img src="https://sonarcloud.io/api/project_badges/measure?project=hardyscc_aws-nestjs-starter&metric=bugs" alt="Bugs"></a>
<a href="https://sonarcloud.io/project/issues?id=hardyscc_aws-nestjs-starter&resolved=false"><img src="https://sonarcloud.io/api/project_badges/measure?project=hardyscc_aws-nestjs-starter&metric=code_smells" alt="Code Smells"></a>
<a href="https://github.com/hardyscc/aws-nestjs-starter/blob/master/LICENSE"><img src="https://img.shields.io/github/license/hardyscc/aws-nestjs-starter" alt="License"></a>
<a href="https://twitter.com/hardyscchk"><img src="https://img.shields.io/twitter/follow/hardyscchk.svg?style=social&label=Follow"></a>
</p>

## Description

A starter project that makes creating a deployable AWS Serverless project extremely easy.

## Technologies

- [AWS Lambda](https://aws.amazon.com/lambda)
- [AWS DynamoDB](https://aws.amazon.com/dynamodb)
- [Serverless](https://serverless.com/framework/docs/providers/aws/)
- [NestJS](https://docs.nestjs.com/)
- [NestJS GraphQL](https://docs.nestjs.com/graphql/quick-start)
- [NestJS Dynamoose](https://github.com/hardyscc/nestjs-dynamoose)

## Usage

```bash
git clone https://github.com/hardyscc/aws-nestjs-starter.git <Your_Project_Name>
cd <Your_Project_Name>

npm install
```

After that find and replace `aws-nestjs-starter` to your project name on the following files:

- package.json
- serverless.yml
- .env

## Setup AWS Credentials

1. [Sign up for an AWS account](https://serverless.com/framework/docs/providers/aws/guide/credentials#sign-up-for-an-aws-account)

2. Login to your AWS account and go to the **Identity & Access Management (IAM)** page.

3. Click on **Users** and then **Add user**. Enter a name in the first field to remind you this User is related to the Serverless Framework, like `serverless-admin`. Enable **Programmatic access** by clicking the checkbox. Click **Next** to go through to the Permissions page. Click on **Attach existing policies directly**. Search for and select **AdministratorAccess** then click **Next: Review**. Check to make sure everything looks good and click **Create user**.

4. View and copy the **API Key & Secret** to a temporary place. You'll need it in the next step.

## Setup Workstation

Install AWS CLI

- Windows: `choco install awscli`
- MacOS: `brew install awscli`

Config AWS CLI

```bash
$ aws configure

AWS Access Key ID [****************TKYQ]:
AWS Secret Access Key [****************yNO2]:
Default region name [us-east-1]:
Default output format [None]:
```

> Please enter your **AWS Access Key ID**, **AWS Secret Access Key** and **Default region name**

## Deployment

```bash
# deploy to AWS
$ npm run deploy
```

## Install DynamoDB local

```bash
# download dynamodb local into .dynamodb folder
$ npm run ddb:install
```

## Local Offline Development

```bash
# start dynamodb local
$ npm run ddb:start

# start serverless-offline server
$ npm run sls:offline

# start serverless-offline server and connect to online dynamodb
$ npm run sls:online
```

## Local NestJS Development - (Optional)

```bash
# start dynamodb local
$ npm run ddb:start

# start local nestjs server
$ npm start

# start local nestjs server in watch mode
$ npm run start:watch

# start local nestjs server and connect to online dynamodb
$ npm run start:online
```

## Tools

```bash
# re-generate the resources/dynamodb.yml from schemas
$ npm run genres
```

## Unit Testing

```bash
# run unit test
$ npm test

# run unit test with coverage
$ npm run test:cov
```

## E2E Testing

```bash
# start dynamodb local
$ npm run ddb:start

# run unit test with coverage
$ npm run test:e2e
```

## GraphQL Endpoint Test

- offline: http://localhost:3000/dev/graphql
- local: http://localhost:3000/graphql
- AWS: https://<your_aws_deployment_id>.execute-api.<your_aws_region>.amazonaws.com/dev/graphql

```graphql
mutation {
  createNotification(
    input: { targetId: "device1", userId: "user1", content: "Hello World" }
  ) {
    id
  }
}
```

```graphql
query {
  notificationByUserId(userId: "user1") {
    id
    targetId
    userId
    content
    createAt
  }
}
```

```graphql
query {
  notificationByTargetId(targetId: "device1") {
    id
    targetId
    userId
    content
    createAt
  }
}
```

```graphql
mutation {
  updateNotification(
    id: "1ca7726e-0af8-4ff1-8ef1-4eae97377162"
    input: { status: Deleted }
  ) {
    id
    targetId
    userId
    content
    createAt
  }
}
```

## RESTful Endpoint Test

> Please remove `/dev` from path if test using local nestjs mode

```
curl -X POST 'http://localhost:3000/dev/notification' \
  -H 'Content-Type: application/json' \
  --data-raw '{ "targetId": "device1", "userId": "user1", "content": "Hello" }'
```

```
curl -X GET 'http://localhost:3000/dev/notification?targetId=device1'
```

```
curl -X GET 'http://localhost:3000/dev/notification?userId=user1'
```

```
curl -X PATCH 'http://localhost:3000/dev/notification/a30f7101-2434-4443-87fa-493c9d9d3358' \
  -H 'Content-Type: application/json' \
  --data-raw '{ "status": "Deleted" }'
```

## Stay in touch

- Author - [Hardys](mailto:hardyscc@gmail.com)
- Twitter - [@hardyscchk](https://twitter.com/hardyscchk)

# AWS GitLab CI/CD Pipeline Setup

## GitLab Variables

This repository utilizes the following GitLab variables for AWS:

- **AWS_ACCESS_KEY_ID**: The access key ID for your AWS account.
- **AWS_ECR_REPO_NAME**: The name of the Amazon ECR repository used in this project.
- **AWS_EKS_CLUSTER_NAME**: The name of the Amazon EKS cluster being used.
- **AWS_EKS_NG_NAME**: The name of the Amazon EKS node group within the cluster.
- **AWS_REGION**: The AWS region where the resources are deployed.
- **AWS_SECRET_ACCESS_KEY**: The secret access key for your AWS account.
- **REPOSITORY_URI**: The URI for the ECR repository (replace `<AWS_Account_Id>` with your actual AWS account ID):`<AWS_Account_Id>.dkr.ecr.us-east-1.amazonaws.com`
	
## GitLab Runner on Amazon Linux 2 EC2 Instance

This guide details setting up a GitLab Runner on an Amazon Linux 2 EC2 instance. The runner will execute your GitLab CI/CD pipelines.

**Prerequisites:**

* An Amazon Linux 2 EC2 instance with SSH access.
* A GitLab account with a project requiring a runner.

**Steps:**

1. **Launch and Login:** Launch an Amazon Linux 2 EC2 instance and log in via SSH.

2. **Install Git:**

   ```bash
   sudo yum -y install git
   ```

3. **Download GitLab Runner Binary:**

   ```bash
   sudo curl -L --output /usr/bin/gitlab-runner "https://gitlab-runner-downloads.s3.amazonaws.com/latest/binaries/gitlab-runner-linux-amd64"
   ```

4. **Make Runner Executable:**

   ```bash
   sudo chmod +x /usr/bin/gitlab-runner
   ```

5. **Create GitLab Runner User:**

   ```bash
   sudo useradd --comment 'GitLab Runner' --create-home gitlab-runner --shell /bin/bash
   ```

6. **Install Runner:**

   ```bash
   sudo gitlab-runner install --user=gitlab-runner --working-directory=/home/gitlab-runner
   ```

7. **Register Runner with GitLab:**

   * Obtain a registration token from your GitLab project's CI/CD settings under Runners.
   * sudo gitlab-runner register -n \
	  --url "https://pscode.lioncloud.net" \
	  --registration-token REGISTRATION_TOKEN  \
	  --executor docker \
	  --description "My Docker Runner" \
	  --docker-image "docker:24.0.5" \
	  --docker-privileged \
	  --docker-volumes "/certs/client"
	
	* Get token by using steps in below		* https://docs.gitlab.com/ee/ci/runners/runners_scope.html#create-a-project-runner-with-a-runner-authentication-token

8. **Start Runner Service:**

   ```bash
   sudo gitlab-runner run
   ```

   Verify the runner's status in the GitLab project's CI/CD > Runners section.

**Optional: Configure sudo access for Runner User**

1. Add the `gitlab-runner` user to the `wheel` group:

   ```bash
   sudo usermod -aG wheel gitlab-runner
   ```

2. Edit the `/etc/sudoers` file (use `sudo visudo` with caution) and add:

   ```
   gitlab-runner ALL=(ALL) NOPASSWD:ALL
   ```

   This allows the runner to use `sudo` without a password prompt (be aware of security implications).

**Additional Steps**

- Update packages: `sudo yum -y update`
- Install Docker (if needed): `sudo yum -y install docker`
- Start Docker service: `sudo service docker start`

**Notes:**

* The executor type (step 7) depends on your project's requirements (e.g., shell for basic scripts, docker for containerized builds).
* Configure security groups on your EC2 instance to allow communication with your GitLab server.
* Consider using environment variables for sensitive information like the registration token instead of storing it directly in commands.

## Get Your ALB DNS Name from AWS Console

This guide walks you through retrieving the DNS name of your Application Load Balancer (ALB) using the AWS Management Console.

**Prerequisites**

* An AWS account with access to the console.
* Permissions to view ALBs.

**Steps:**

1. **Navigate to Elastic Load Balancing:** In the AWS Management Console search bar, type "Elastic Load Balancing" and select the service. Alternatively, navigate to Services > EC2 > Load Balancers.

2. **Select your ALB:** Locate your ALB by name or identifier and click on it to access details.

3. **Find the DNS Name:** Look for the "DNS name" field under the "Description" tab. This is your ALB's public URL (e.g., `your-alb-name.region.elasticloadbalancing.amazonaws.com`).
  - GraphQL URL :  `<your-alb-url>/graphql`
  - RabbitMQ URL : `<your-alb-url>`
   
