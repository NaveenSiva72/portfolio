// All the words on the site live here. Edit, then run: node build.mjs

export const me = {
  name: 'Naveen S',
  role: 'Software Engineer',
  intro: 'I build Java backends, and AI agents that debug and test them. Based in Chennai, working at FourKites.',
  email: 'naveensiva72@gmail.com',
  phone: '+91 63747 91168',
  linkedin: 'https://www.linkedin.com/in/naveen-s-548b7b229',
  github: 'https://github.com/NaveenSiva72',
  resume: 'assets/Naveen-S-Resume.pdf',
};

export const about = {
  lead: 'I have 2.5+ years of experience in Java backend and AI automation. I joined FourKites as an intern in 2023, and now own its core user, company and location services.',
  more: 'I like taking a feature all the way: the design, the code, the tests and the rollout. I also mentor interns, and help them ship production code within their first few weeks.',
  degree: 'B.Tech., Information Technology, 2020 to 2024',
  college: 'Sri Krishna College of Engineering and Technology, Coimbatore',
};

// Each job has topics, and each topic has [title, one or two short sentences].
export const jobs = [
  {
    title: 'Software Engineer', org: 'FourKites, Chennai', when: 'Jul 2024 to present',
    topics: [
      ['AI and automation', [
        ['MCP servers for an AI agent', 'Two servers with scoped access across six repositories, and a test suite that checks the agent picks the right tool.'],
        ['RCA bot', 'When a bug is filed, it reads the repo, logs and internal context, then reports what likely broke.'],
        ['UAT agent', 'Checks each change against the product acceptance criteria before release.'],
        ['Test writing agents', 'One opens pull requests with acceptance tests. Another writes test cases from Jira tickets.'],
      ]],
      ['Kafka and performance', [
        ['Streaming platform', 'Handles 100K+ events per second, with consumer scaling, retries and schema evolution.'],
        ['Kafka client migration', 'Moved three services on two clouds to a new client, with a way back at every step.'],
        ['75% faster APIs', 'Redis caching, PostgreSQL query tuning, async processing and connection pooling.'],
        ['Bulk user upload', 'Designed with Java virtual threads and Kafka, to replace a process that took about 30 minutes per file.'],
      ]],
      ['Product features', [
        ['Booking module', 'Permissions on 77 endpoints, shared saved filters, CSV export and automatic container tracking.'],
        ['Contact graph', 'Contacts linked to carriers, customers, suppliers and places in Neo4j, in step with PostgreSQL.'],
        ['Customer data', 'A new customer on a shipment is now created and linked automatically.'],
      ]],
      ['Security and identity', [
        ['Safer sign-in', 'Bot protection, audit logs, device limits and one-time SSO tokens.'],
        ['Service accounts', 'Machines sign their requests instead of using passwords, and access can be revoked instantly.'],
        ['New identity platform', 'Designed the data sync and single sign-on move to a Java service with Keycloak.'],
      ]],
      ['Upgrades and cloud', [
        ['Ruby 2.7 to 3.4', 'Led the move across 14+ dependent services. Security vulnerabilities fell from 4,736 to 21.'],
        ['PostgreSQL 13 to 16', 'Upgraded two production databases with zero downtime.'],
        ['10TB+ Elasticsearch move', 'Moved production data with zero downtime by writing to both clusters.'],
        ['Kubernetes', 'Moved a backend service from Elastic Beanstalk to EKS, deployed through ArgoCD.'],
      ]],
      ['Quality and monitoring', [
        ['Nightly test pipeline', 'Builds, tests and reports real coverage for 13 services.'],
        ['Monitoring', 'Dashboards with SigNoz, Prometheus, Grafana, OpenTelemetry and CloudWatch.'],
        ['Data pipelines', 'Airflow workflows and Snowflake pipelines for analytics and reporting.'],
      ]],
    ],
  },
  {
    title: 'Software Engineer Intern', org: 'FourKites, Chennai', when: 'Jun 2023 to Jun 2024',
    topics: [
      ['Full-stack work', [
        ['Backend and frontend', 'Built REST APIs with Java, Spring Boot and Ruby on Rails, and shipped frontend features.'],
        ['Test coverage, 10% to 97%', 'Raised automated coverage of the most critical services.'],
        ['Deployments, 45 minutes to 8', 'Sped up the Jenkins and Docker pipelines.'],
        ['Alerting chatbot', 'Cut operational overhead by 45%, with fewer false alarms.'],
        ['30% fewer production bugs', 'Through better testing, debugging and code quality.'],
        ['Tracing', 'Added distributed tracing and custom metrics with Jaeger.'],
      ]],
    ],
  },
];

export const skills = [
  ['AI and automation', 'MCP (Model Context Protocol), Claude, AI agent integrations'],
  ['Languages', 'Java, Python, Ruby, SQL'],
  ['Backend', 'Spring Boot, Ruby on Rails, Hibernate, JPA, REST APIs, OAuth, JMS, virtual threads'],
  ['Architecture', 'Microservices, event-driven architecture, distributed systems, HLD and LLD'],
  ['Databases', 'PostgreSQL, MySQL, MongoDB, DynamoDB, Neo4j, Redis, Elasticsearch, Snowflake, Redshift'],
  ['Messaging', 'Kafka (Streams, Connect), AKHQ, Schema Registry, SQS'],
  ['Cloud', 'AWS (Lambda, EC2, S3, EKS, CloudWatch, SNS, API Gateway, RDS, IAM), Azure (AKS, Service Bus, Monitor, Log Analytics), Kubernetes, Docker, Helm, Terraform'],
  ['Delivery and monitoring', 'GitHub Actions, Jenkins, ArgoCD, Airflow, SigNoz, Prometheus, Grafana, OpenTelemetry, Jaeger, JMeter'],
  ['Testing', 'JUnit, Mockito, Pytest'],
];

export const awards = [
  ['Winner, Smart India Hackathon', 'Ministry of Culture, 2022'],
  ['Winner, One Step Adoption Hackathon', 'FourKites'],
  ['TiE Appathon National Hackathon', 'TiE University, 2022'],
];

export const totals = [
  ['539', 'pull requests merged'],
  ['814', 'code reviews'],
  ['509', 'tasks completed'],
  ['27', 'root-cause analyses'],
];
