import type { CourseAssessmentMap } from "@/data/courseLabTypes";

// Labs adapted from the course exercises; questions grounded in its curriculum.
const set4: CourseAssessmentMap = {
  "networking": {
    "labs": [
      {
        "title": "Calculate a subnet",
        "level": "Starter",
        "scenario": "Given the network 192.168.1.0/24, determine the usable host range and broadcast address.",
        "tasks": [
          "Review the Networking lessons relevant to this task and identify the required inputs and outputs.",
          "Given the network 192.168.1.0/24, determine the usable host range and broadcast address.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Networking concepts your solution uses and why."
        ],
        "language": "bash",
        "successCriteria": [
          "Your solution satisfies this brief: Given the network 192.168.1.0/24, determine the usable host range and broadcast address.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "A /24 has 256 addresses; the first is network, the last is broadcast."
      },
      {
        "title": "Resolve a domain manually",
        "level": "Core",
        "scenario": "Use dig to find the A record and the authoritative name servers for a domain.",
        "tasks": [
          "Review the Networking lessons relevant to this task and identify the required inputs and outputs.",
          "Use dig to find the A record and the authoritative name servers for a domain.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Networking concepts your solution uses and why."
        ],
        "language": "bash",
        "successCriteria": [
          "Your solution satisfies this brief: Use dig to find the A record and the authoritative name servers for a domain.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Try dig example.com and dig example.com NS."
      },
      {
        "title": "Trace a network path",
        "level": "Challenge",
        "scenario": "Use traceroute to see the hops between your machine and a public website.",
        "tasks": [
          "Review the Networking lessons relevant to this task and identify the required inputs and outputs.",
          "Use traceroute to see the hops between your machine and a public website.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Networking concepts your solution uses and why."
        ],
        "language": "bash",
        "successCriteria": [
          "Your solution satisfies this brief: Use traceroute to see the hops between your machine and a public website.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Run traceroute example.com and inspect the hop latencies."
      }
    ],
    "quiz": [
      {
        "q": "Which Networking concept best matches this task? Compare the 7-layer OSI model with the practical 4-layer TCP/IP model used on the real internet.",
        "options": [
          "OSI and TCP/IP models",
          "IP addressing",
          "Subnets",
          "Routing"
        ],
        "answer": 0,
        "explain": "OSI and TCP/IP models: Compare the 7-layer OSI model with the practical 4-layer TCP/IP model used on the real internet."
      },
      {
        "q": "Which Networking concept best matches this task? Calculate subnet ranges using CIDR notation like `/24` and understand subnet masks.",
        "options": [
          "Routing",
          "Subnets",
          "NAT",
          "TCP vs UDP"
        ],
        "answer": 1,
        "explain": "Subnets: Calculate subnet ranges using CIDR notation like `/24` and understand subnet masks."
      },
      {
        "q": "Which Networking concept best matches this task? Compare connection-oriented, reliable TCP against fast, connectionless UDP and when to use each.",
        "options": [
          "Ports and sockets",
          "DNS",
          "TCP vs UDP",
          "DHCP"
        ],
        "answer": 2,
        "explain": "TCP vs UDP: Compare connection-oriented, reliable TCP against fast, connectionless UDP and when to use each."
      },
      {
        "q": "Which Networking concept best matches this task? Learn how domain names resolve to IP addresses through recursive resolvers and record types like A, AAAA, and CNAME.",
        "options": [
          "DHCP",
          "ICMP and ping",
          "HTTP/HTTPS",
          "DNS"
        ],
        "answer": 3,
        "explain": "DNS: Learn how domain names resolve to IP addresses through recursive resolvers and record types like A, AAAA, and CNAME."
      },
      {
        "q": "Which Networking concept best matches this task? Understand HTTP request/response structure, methods, status codes, and how HTTPS adds encryption via TLS.",
        "options": [
          "HTTP/HTTPS",
          "TLS handshake",
          "Cookies and headers",
          "CDNs"
        ],
        "answer": 0,
        "explain": "HTTP/HTTPS: Understand HTTP request/response structure, methods, status codes, and how HTTPS adds encryption via TLS."
      },
      {
        "q": "Which Networking concept best matches this task? Understand how cookies maintain state and how headers like `Content-Type` and `Authorization` control requests.",
        "options": [
          "CDNs",
          "Cookies and headers",
          "Load balancing",
          "dig and nslookup"
        ],
        "answer": 1,
        "explain": "Cookies and headers: Understand how cookies maintain state and how headers like `Content-Type` and `Authorization` control requests."
      },
      {
        "q": "Which Networking concept best matches this task? Query DNS records directly using `dig example.com` or `nslookup example.com`.",
        "options": [
          "traceroute",
          "netstat and ss",
          "dig and nslookup",
          "tcpdump basics"
        ],
        "answer": 2,
        "explain": "dig and nslookup: Query DNS records directly using `dig example.com` or `nslookup example.com`."
      },
      {
        "q": "Which Networking concept best matches this task? List active connections and listening ports using `ss -tulpn` or the older `netstat`.",
        "options": [
          "tcpdump basics",
          "Firewalls",
          "OSI and TCP/IP models",
          "netstat and ss"
        ],
        "answer": 3,
        "explain": "netstat and ss: List active connections and listening ports using `ss -tulpn` or the older `netstat`."
      }
    ]
  },
  "docker": {
    "labs": [
      {
        "title": "Run your first container",
        "level": "Starter",
        "scenario": "Start an Nginx container and map it to port 8080 on your host.",
        "tasks": [
          "Review the Docker lessons relevant to this task and identify the required inputs and outputs.",
          "Start an Nginx container and map it to port 8080 on your host.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Docker concepts your solution uses and why."
        ],
        "language": "bash",
        "successCriteria": [
          "Your solution satisfies this brief: Start an Nginx container and map it to port 8080 on your host.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `docker run -d -p 8080:80 nginx`."
      },
      {
        "title": "Write a Dockerfile",
        "level": "Core",
        "scenario": "Containerize a simple Node.js script that prints a message when run.",
        "tasks": [
          "Review the Docker lessons relevant to this task and identify the required inputs and outputs.",
          "Containerize a simple Node.js script that prints a message when run.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Docker concepts your solution uses and why."
        ],
        "language": "bash",
        "successCriteria": [
          "Your solution satisfies this brief: Containerize a simple Node.js script that prints a message when run.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `FROM node:20-alpine`, `COPY`, and `CMD [\"node\", \"index.js\"]`."
      },
      {
        "title": "Persist data with a volume",
        "level": "Challenge",
        "scenario": "Run a Postgres container that keeps its data after the container is removed.",
        "tasks": [
          "Review the Docker lessons relevant to this task and identify the required inputs and outputs.",
          "Run a Postgres container that keeps its data after the container is removed.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Docker concepts your solution uses and why."
        ],
        "language": "bash",
        "successCriteria": [
          "Your solution satisfies this brief: Run a Postgres container that keeps its data after the container is removed.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Mount a named volume to `/var/lib/postgresql/data`."
      }
    ],
    "quiz": [
      {
        "q": "Which Docker concept best matches this task? Understand that an image is a read-only template built from a Dockerfile, while a container is a running instance of that image created with `docker run`.",
        "options": [
          "Images vs containers",
          "docker run",
          "Ports and volumes",
          "Logs"
        ],
        "answer": 0,
        "explain": "Images vs containers: Understand that an image is a read-only template built from a Dockerfile, while a container is a running instance of that image created with `docker run`."
      },
      {
        "q": "Which Docker concept best matches this task? Map host ports to container ports with `-p 8080:80` and persist data outside the container filesystem with `-v myvolume:/data`.",
        "options": [
          "Logs",
          "Ports and volumes",
          "Cleanup",
          "Dockerfile syntax"
        ],
        "answer": 1,
        "explain": "Ports and volumes: Map host ports to container ports with `-p 8080:80` and persist data outside the container filesystem with `-v myvolume:/data`."
      },
      {
        "q": "Which Docker concept best matches this task? Write a Dockerfile using `FROM`, `WORKDIR`, `COPY`, `RUN`, `EXPOSE`, and `CMD` instructions to define how an image is built and started.",
        "options": [
          "Layers and caching",
          "Multi-stage builds",
          "Dockerfile syntax",
          "Image size"
        ],
        "answer": 2,
        "explain": "Dockerfile syntax: Write a Dockerfile using `FROM`, `WORKDIR`, `COPY`, `RUN`, `EXPOSE`, and `CMD` instructions to define how an image is built and started."
      },
      {
        "q": "Which Docker concept best matches this task? Use multiple `FROM` stages in one Dockerfile so you can compile in a heavy build stage and copy only the final artifact into a slim runtime image.",
        "options": [
          "Image size",
          "Registries",
          "docker compose up",
          "Multi-stage builds"
        ],
        "answer": 3,
        "explain": "Multi-stage builds: Use multiple `FROM` stages in one Dockerfile so you can compile in a heavy build stage and copy only the final artifact into a slim runtime image."
      },
      {
        "q": "Which Docker concept best matches this task? Define multi-container applications in a `docker-compose.yml` file and start them all together with `docker compose up`.",
        "options": [
          "docker compose up",
          "Services and networks",
          "Volumes",
          "Environment config"
        ],
        "answer": 0,
        "explain": "docker compose up: Define multi-container applications in a `docker-compose.yml` file and start them all together with `docker compose up`."
      },
      {
        "q": "Which Docker concept best matches this task? Declare named volumes in `docker-compose.yml` under `volumes:` to persist database data across container restarts.",
        "options": [
          "Environment config",
          "Volumes",
          "Dev workflows",
          "Health checks"
        ],
        "answer": 1,
        "explain": "Volumes: Declare named volumes in `docker-compose.yml` under `volumes:` to persist database data across container restarts."
      },
      {
        "q": "Which Docker concept best matches this task? Add a `HEALTHCHECK` instruction to a Dockerfile so Docker can detect and report when a container's application stops responding.",
        "options": [
          "Security scanning",
          "Resource limits",
          "Health checks",
          "Logging drivers"
        ],
        "answer": 2,
        "explain": "Health checks: Add a `HEALTHCHECK` instruction to a Dockerfile so Docker can detect and report when a container's application stops responding."
      },
      {
        "q": "Which Docker concept best matches this task? Constrain container CPU and memory with `--memory` and `--cpus` flags or Compose `deploy.resources.limits` to prevent one container from starving others.",
        "options": [
          "Logging drivers",
          "CI integration",
          "Images vs containers",
          "Resource limits"
        ],
        "answer": 3,
        "explain": "Resource limits: Constrain container CPU and memory with `--memory` and `--cpus` flags or Compose `deploy.resources.limits` to prevent one container from starving others."
      }
    ]
  },
  "kubernetes": {
    "labs": [
      {
        "title": "Deploy your first app",
        "level": "Starter",
        "scenario": "Create a Deployment running three replicas of an nginx image.",
        "tasks": [
          "Review the Kubernetes lessons relevant to this task and identify the required inputs and outputs.",
          "Create a Deployment running three replicas of an nginx image.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Kubernetes concepts your solution uses and why."
        ],
        "language": "yaml",
        "successCriteria": [
          "Your solution satisfies this brief: Create a Deployment running three replicas of an nginx image.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `kubectl create deployment nginx --image=nginx --replicas=3`."
      },
      {
        "title": "Expose a Service",
        "level": "Core",
        "scenario": "Expose your nginx Deployment so it is reachable from outside the cluster.",
        "tasks": [
          "Review the Kubernetes lessons relevant to this task and identify the required inputs and outputs.",
          "Expose your nginx Deployment so it is reachable from outside the cluster.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Kubernetes concepts your solution uses and why."
        ],
        "language": "yaml",
        "successCriteria": [
          "Your solution satisfies this brief: Expose your nginx Deployment so it is reachable from outside the cluster.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `kubectl expose deployment nginx --type=NodePort --port=80`."
      },
      {
        "title": "Store config separately",
        "level": "Challenge",
        "scenario": "Create a ConfigMap holding an APP_ENV value and mount it into a Pod as an environment variable.",
        "tasks": [
          "Review the Kubernetes lessons relevant to this task and identify the required inputs and outputs.",
          "Create a ConfigMap holding an APP_ENV value and mount it into a Pod as an environment variable.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Kubernetes concepts your solution uses and why."
        ],
        "language": "yaml",
        "successCriteria": [
          "Your solution satisfies this brief: Create a ConfigMap holding an APP_ENV value and mount it into a Pod as an environment variable.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `kubectl create configmap` then reference it with `envFrom` in the Pod spec."
      }
    ],
    "quiz": [
      {
        "q": "Which Kubernetes concept best matches this task? Learn the roles of the control plane (API server, scheduler, etcd, controller manager) and worker nodes (kubelet, kube-proxy, container runtime).",
        "options": [
          "Architecture",
          "kubectl",
          "Pods",
          "ReplicaSets"
        ],
        "answer": 0,
        "explain": "Architecture: Learn the roles of the control plane (API server, scheduler, etcd, controller manager) and worker nodes (kubelet, kube-proxy, container runtime)."
      },
      {
        "q": "Which Kubernetes concept best matches this task? Understand that a Pod is the smallest deployable unit, wrapping one or more containers that share networking and storage.",
        "options": [
          "ReplicaSets",
          "Pods",
          "Deployments",
          "Services"
        ],
        "answer": 1,
        "explain": "Pods: Understand that a Pod is the smallest deployable unit, wrapping one or more containers that share networking and storage."
      },
      {
        "q": "Which Kubernetes concept best matches this task? Expose a set of Pods with a stable virtual IP using a `ClusterIP`, `NodePort`, or `LoadBalancer` Service.",
        "options": [
          "Ingress",
          "ConfigMaps",
          "Services",
          "Secrets"
        ],
        "answer": 2,
        "explain": "Services: Expose a set of Pods with a stable virtual IP using a `ClusterIP`, `NodePort`, or `LoadBalancer` Service."
      },
      {
        "q": "Which Kubernetes concept best matches this task? Externalize non-sensitive configuration values into a ConfigMap and mount them as environment variables or files.",
        "options": [
          "Secrets",
          "Namespaces",
          "Volumes",
          "ConfigMaps"
        ],
        "answer": 3,
        "explain": "ConfigMaps: Externalize non-sensitive configuration values into a ConfigMap and mount them as environment variables or files."
      },
      {
        "q": "Which Kubernetes concept best matches this task? Attach persistent storage to Pods using `PersistentVolume` and `PersistentVolumeClaim` objects.",
        "options": [
          "Volumes",
          "StatefulSets",
          "Autoscaling",
          "Jobs and CronJobs"
        ],
        "answer": 0,
        "explain": "Volumes: Attach persistent storage to Pods using `PersistentVolume` and `PersistentVolumeClaim` objects."
      },
      {
        "q": "Which Kubernetes concept best matches this task? Configure a HorizontalPodAutoscaler to automatically add or remove Pod replicas based on CPU or custom metrics.",
        "options": [
          "Jobs and CronJobs",
          "Autoscaling",
          "Rolling updates",
          "Helm charts"
        ],
        "answer": 1,
        "explain": "Autoscaling: Configure a HorizontalPodAutoscaler to automatically add or remove Pod replicas based on CPU or custom metrics."
      },
      {
        "q": "Which Kubernetes concept best matches this task? Package a set of Kubernetes manifests into a reusable Helm chart and install it with `helm install myapp ./chart`.",
        "options": [
          "RBAC",
          "Monitoring",
          "Helm charts",
          "Troubleshooting pods"
        ],
        "answer": 2,
        "explain": "Helm charts: Package a set of Kubernetes manifests into a reusable Helm chart and install it with `helm install myapp ./chart`."
      },
      {
        "q": "Which Kubernetes concept best matches this task? Collect cluster and application metrics with Prometheus and visualize them in Grafana dashboards.",
        "options": [
          "Troubleshooting pods",
          "GitOps intro",
          "Architecture",
          "Monitoring"
        ],
        "answer": 3,
        "explain": "Monitoring: Collect cluster and application metrics with Prometheus and visualize them in Grafana dashboards."
      }
    ]
  },
  "cloud": {
    "labs": [
      {
        "title": "Launch a VM",
        "level": "Starter",
        "scenario": "Create a virtual machine in the free tier and connect to it over SSH.",
        "tasks": [
          "Review the Cloud Fundamentals lessons relevant to this task and identify the required inputs and outputs.",
          "Create a virtual machine in the free tier and connect to it over SSH.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Cloud Fundamentals concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Create a virtual machine in the free tier and connect to it over SSH.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Choose the smallest instance type and open port 22 in the security group/firewall."
      },
      {
        "title": "Store a file in object storage",
        "level": "Core",
        "scenario": "Upload a file to a storage bucket and make it publicly readable via URL.",
        "tasks": [
          "Review the Cloud Fundamentals lessons relevant to this task and identify the required inputs and outputs.",
          "Upload a file to a storage bucket and make it publicly readable via URL.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Cloud Fundamentals concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Upload a file to a storage bucket and make it publicly readable via URL.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Create a bucket, upload the object, then adjust its access policy."
      },
      {
        "title": "Set a budget alert",
        "level": "Challenge",
        "scenario": "Configure an alert that notifies you if monthly spend exceeds $10.",
        "tasks": [
          "Review the Cloud Fundamentals lessons relevant to this task and identify the required inputs and outputs.",
          "Configure an alert that notifies you if monthly spend exceeds $10.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Cloud Fundamentals concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Configure an alert that notifies you if monthly spend exceeds $10.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use the provider's budgeting/cost management console to create a threshold alert."
      }
    ],
    "quiz": [
      {
        "q": "Which Cloud Fundamentals concept best matches this task? Understand the shift from owning physical servers to renting on-demand compute and storage from a provider like AWS or Azure.",
        "options": [
          "What is the cloud",
          "IaaS, PaaS, SaaS",
          "Regions and zones",
          "Shared responsibility"
        ],
        "answer": 0,
        "explain": "What is the cloud: Understand the shift from owning physical servers to renting on-demand compute and storage from a provider like AWS or Azure."
      },
      {
        "q": "Which Cloud Fundamentals concept best matches this task? Learn why cloud providers organize data centers into geographic regions and availability zones for latency and redundancy.",
        "options": [
          "Shared responsibility",
          "Regions and zones",
          "Pricing models",
          "Virtual machines"
        ],
        "answer": 1,
        "explain": "Regions and zones: Learn why cloud providers organize data centers into geographic regions and availability zones for latency and redundancy."
      },
      {
        "q": "Which Cloud Fundamentals concept best matches this task? Provision a virtual machine (EC2 instance, Azure VM, or GCE instance), choose an instance size, and SSH into it.",
        "options": [
          "Object storage",
          "Managed databases",
          "Virtual machines",
          "Networking and VPCs"
        ],
        "answer": 2,
        "explain": "Virtual machines: Provision a virtual machine (EC2 instance, Azure VM, or GCE instance), choose an instance size, and SSH into it."
      },
      {
        "q": "Which Cloud Fundamentals concept best matches this task? Launch a managed relational database (e.g. Amazon RDS, Azure SQL) that handles backups and patching automatically.",
        "options": [
          "Networking and VPCs",
          "Load balancers",
          "Serverless functions",
          "Managed databases"
        ],
        "answer": 3,
        "explain": "Managed databases: Launch a managed relational database (e.g. Amazon RDS, Azure SQL) that handles backups and patching automatically."
      },
      {
        "q": "Which Cloud Fundamentals concept best matches this task? Deploy a function (AWS Lambda, Azure Functions) that runs in response to an event without managing a server.",
        "options": [
          "Serverless functions",
          "Containers in the cloud",
          "Queues and events",
          "Managed identity"
        ],
        "answer": 0,
        "explain": "Serverless functions: Deploy a function (AWS Lambda, Azure Functions) that runs in response to an event without managing a server."
      },
      {
        "q": "Which Cloud Fundamentals concept best matches this task? Decouple services using a message queue (SQS) or event bus (EventBridge) so components communicate asynchronously.",
        "options": [
          "Managed identity",
          "Queues and events",
          "Secrets management",
          "Monitoring"
        ],
        "answer": 1,
        "explain": "Queues and events: Decouple services using a message queue (SQS) or event bus (EventBridge) so components communicate asynchronously."
      },
      {
        "q": "Which Cloud Fundamentals concept best matches this task? Track resource health and performance using CloudWatch, Azure Monitor, or Cloud Monitoring dashboards and alarms.",
        "options": [
          "Cost optimization",
          "Backups",
          "Monitoring",
          "Well-architected principles"
        ],
        "answer": 2,
        "explain": "Monitoring: Track resource health and performance using CloudWatch, Azure Monitor, or Cloud Monitoring dashboards and alarms."
      },
      {
        "q": "Which Cloud Fundamentals concept best matches this task? Configure automated snapshots for VM disks and databases to enable point-in-time recovery.",
        "options": [
          "Well-architected principles",
          "Deploying a real app",
          "What is the cloud",
          "Backups"
        ],
        "answer": 3,
        "explain": "Backups: Configure automated snapshots for VM disks and databases to enable point-in-time recovery."
      }
    ]
  },
  "devops": {
    "labs": [
      {
        "title": "Build a CI pipeline",
        "level": "Starter",
        "scenario": "Create a GitHub Actions workflow that runs tests on every pull request.",
        "tasks": [
          "Review the DevOps lessons relevant to this task and identify the required inputs and outputs.",
          "Create a GitHub Actions workflow that runs tests on every pull request.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which DevOps concepts your solution uses and why."
        ],
        "language": "bash",
        "successCriteria": [
          "Your solution satisfies this brief: Create a GitHub Actions workflow that runs tests on every pull request.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Add a `.github/workflows/ci.yml` with a `pull_request` trigger and a test step."
      },
      {
        "title": "Add a deploy stage",
        "level": "Core",
        "scenario": "Extend your pipeline so merges to main automatically deploy to a staging environment.",
        "tasks": [
          "Review the DevOps lessons relevant to this task and identify the required inputs and outputs.",
          "Extend your pipeline so merges to main automatically deploy to a staging environment.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which DevOps concepts your solution uses and why."
        ],
        "language": "bash",
        "successCriteria": [
          "Your solution satisfies this brief: Extend your pipeline so merges to main automatically deploy to a staging environment.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use a separate job with `if: github.ref == 'refs/heads/main'`."
      },
      {
        "title": "Write a postmortem",
        "level": "Challenge",
        "scenario": "Draft a blameless postmortem for a hypothetical outage caused by a bad deploy.",
        "tasks": [
          "Review the DevOps lessons relevant to this task and identify the required inputs and outputs.",
          "Draft a blameless postmortem for a hypothetical outage caused by a bad deploy.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which DevOps concepts your solution uses and why."
        ],
        "language": "bash",
        "successCriteria": [
          "Your solution satisfies this brief: Draft a blameless postmortem for a hypothetical outage caused by a bad deploy.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Include timeline, impact, root cause, and at least three follow-up actions."
      }
    ],
    "quiz": [
      {
        "q": "Which DevOps concept best matches this task? Understand how breaking down silos between development and operations reduces lead time and deployment failures.",
        "options": [
          "Why DevOps",
          "Value stream",
          "Trunk-based development",
          "Environments"
        ],
        "answer": 0,
        "explain": "Why DevOps: Understand how breaking down silos between development and operations reduces lead time and deployment failures."
      },
      {
        "q": "Which DevOps concept best matches this task? Practice committing small changes directly to a shared main branch, protected by feature flags and short-lived branches.",
        "options": [
          "Environments",
          "Trunk-based development",
          "Feature flags",
          "Pipeline design"
        ],
        "answer": 1,
        "explain": "Trunk-based development: Practice committing small changes directly to a shared main branch, protected by feature flags and short-lived branches."
      },
      {
        "q": "Which DevOps concept best matches this task? Design a CI/CD pipeline with stages for build, test, and deploy using a tool like GitHub Actions or GitLab CI.",
        "options": [
          "Automated testing",
          "Artifacts",
          "Pipeline design",
          "Deployment strategies"
        ],
        "answer": 2,
        "explain": "Pipeline design: Design a CI/CD pipeline with stages for build, test, and deploy using a tool like GitHub Actions or GitLab CI."
      },
      {
        "q": "Which DevOps concept best matches this task? Build a versioned artifact (Docker image, jar, zip) once and promote the same artifact through each environment.",
        "options": [
          "Deployment strategies",
          "Rollbacks",
          "Logs",
          "Artifacts"
        ],
        "answer": 3,
        "explain": "Artifacts: Build a versioned artifact (Docker image, jar, zip) once and promote the same artifact through each environment."
      },
      {
        "q": "Which DevOps concept best matches this task? Centralize application logs from multiple services into a system like ELK or Loki for searching and correlation.",
        "options": [
          "Logs",
          "Metrics",
          "Tracing",
          "Alerting"
        ],
        "answer": 0,
        "explain": "Logs: Centralize application logs from multiple services into a system like ELK or Loki for searching and correlation."
      },
      {
        "q": "Which DevOps concept best matches this task? Add distributed tracing with OpenTelemetry to follow a request across multiple microservices.",
        "options": [
          "Alerting",
          "Tracing",
          "SLOs",
          "Incident response"
        ],
        "answer": 1,
        "explain": "Tracing: Add distributed tracing with OpenTelemetry to follow a request across multiple microservices."
      },
      {
        "q": "Which DevOps concept best matches this task? Follow an incident response process: detect, triage, mitigate, and communicate during an outage.",
        "options": [
          "Postmortems",
          "Capacity planning",
          "Incident response",
          "Chaos basics"
        ],
        "answer": 2,
        "explain": "Incident response: Follow an incident response process: detect, triage, mitigate, and communicate during an outage."
      },
      {
        "q": "Which DevOps concept best matches this task? Forecast future resource needs based on traffic trends to avoid running out of capacity under load.",
        "options": [
          "Chaos basics",
          "Security in the pipeline",
          "Why DevOps",
          "Capacity planning"
        ],
        "answer": 3,
        "explain": "Capacity planning: Forecast future resource needs based on traffic trends to avoid running out of capacity under load."
      }
    ]
  },
  "terraform": {
    "labs": [
      {
        "title": "Provision your first resource",
        "level": "Starter",
        "scenario": "Write a Terraform config that creates a single S3 bucket, then apply it.",
        "tasks": [
          "Review the Terraform lessons relevant to this task and identify the required inputs and outputs.",
          "Write a Terraform config that creates a single S3 bucket, then apply it.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Terraform concepts your solution uses and why."
        ],
        "language": "hcl",
        "successCriteria": [
          "Your solution satisfies this brief: Write a Terraform config that creates a single S3 bucket, then apply it.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use the `aws_s3_bucket` resource and run `terraform init && terraform apply`."
      },
      {
        "title": "Parameterize with variables",
        "level": "Core",
        "scenario": "Refactor your config to accept the bucket name as a variable with a default value.",
        "tasks": [
          "Review the Terraform lessons relevant to this task and identify the required inputs and outputs.",
          "Refactor your config to accept the bucket name as a variable with a default value.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Terraform concepts your solution uses and why."
        ],
        "language": "hcl",
        "successCriteria": [
          "Your solution satisfies this brief: Refactor your config to accept the bucket name as a variable with a default value.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Declare `variable \"bucket_name\" { default = \"my-bucket\" }` and reference it with `var.bucket_name`."
      },
      {
        "title": "Use for_each",
        "level": "Challenge",
        "scenario": "Create three S3 buckets from a list of names using a single resource block.",
        "tasks": [
          "Review the Terraform lessons relevant to this task and identify the required inputs and outputs.",
          "Create three S3 buckets from a list of names using a single resource block.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Terraform concepts your solution uses and why."
        ],
        "language": "hcl",
        "successCriteria": [
          "Your solution satisfies this brief: Create three S3 buckets from a list of names using a single resource block.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Set `for_each = toset(var.bucket_names)` and use `each.value` in the resource."
      }
    ],
    "quiz": [
      {
        "q": "Which Terraform concept best matches this task? Install the Terraform CLI and run `terraform init` in a project directory to download the required providers.",
        "options": [
          "Install and init",
          "Providers",
          "Resources",
          "Variables"
        ],
        "answer": 0,
        "explain": "Install and init: Install the Terraform CLI and run `terraform init` in a project directory to download the required providers."
      },
      {
        "q": "Which Terraform concept best matches this task? Declare infrastructure with a `resource` block, such as `resource \"aws_instance\" \"web\" { ... }`.",
        "options": [
          "Variables",
          "Resources",
          "Outputs",
          "Data sources"
        ],
        "answer": 1,
        "explain": "Resources: Declare infrastructure with a `resource` block, such as `resource \"aws_instance\" \"web\" { ... }`."
      },
      {
        "q": "Which Terraform concept best matches this task? Read information about existing infrastructure you don't manage using a `data` block.",
        "options": [
          "Expressions and functions",
          "Loops with for_each",
          "Data sources",
          "Conditionals"
        ],
        "answer": 2,
        "explain": "Data sources: Read information about existing infrastructure you don't manage using a `data` block."
      },
      {
        "q": "Which Terraform concept best matches this task? Create multiple similar resources from a map or set using `for_each` instead of duplicating resource blocks.",
        "options": [
          "Conditionals",
          "Local values",
          "Writing modules",
          "Loops with for_each"
        ],
        "answer": 3,
        "explain": "Loops with for_each: Create multiple similar resources from a map or set using `for_each` instead of duplicating resource blocks."
      },
      {
        "q": "Which Terraform concept best matches this task? Package a group of resources into a reusable module with its own `variables.tf` and `outputs.tf`.",
        "options": [
          "Writing modules",
          "Registry modules",
          "Remote state",
          "State locking"
        ],
        "answer": 0,
        "explain": "Writing modules: Package a group of resources into a reusable module with its own `variables.tf` and `outputs.tf`."
      },
      {
        "q": "Which Terraform concept best matches this task? Store `.tfstate` remotely in an S3 bucket or Terraform Cloud so teams share a single source of truth.",
        "options": [
          "State locking",
          "Remote state",
          "Workspaces",
          "Plan reviews in CI"
        ],
        "answer": 1,
        "explain": "Remote state: Store `.tfstate` remotely in an S3 bucket or Terraform Cloud so teams share a single source of truth."
      },
      {
        "q": "Which Terraform concept best matches this task? Run `terraform plan` in a pull request pipeline so reviewers can see infrastructure changes before merge.",
        "options": [
          "Secrets handling",
          "Drift detection",
          "Plan reviews in CI",
          "Importing resources"
        ],
        "answer": 2,
        "explain": "Plan reviews in CI: Run `terraform plan` in a pull request pipeline so reviewers can see infrastructure changes before merge."
      },
      {
        "q": "Which Terraform concept best matches this task? Run `terraform plan` periodically to detect when real infrastructure has drifted from the declared configuration.",
        "options": [
          "Importing resources",
          "Testing infrastructure",
          "Install and init",
          "Drift detection"
        ],
        "answer": 3,
        "explain": "Drift detection: Run `terraform plan` periodically to detect when real infrastructure has drifted from the declared configuration."
      }
    ]
  },
  "data-science": {
    "labs": [
      {
        "title": "Load and inspect",
        "level": "Starter",
        "scenario": "Load a CSV of sales data and print its shape, column types, and summary statistics.",
        "tasks": [
          "Review the Data Science lessons relevant to this task and identify the required inputs and outputs.",
          "Load a CSV of sales data and print its shape, column types, and summary statistics.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Data Science concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Load a CSV of sales data and print its shape, column types, and summary statistics.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `pd.read_csv()` then `.shape`, `.dtypes`, and `.describe()`."
      },
      {
        "title": "Clean a messy column",
        "level": "Core",
        "scenario": "Fix a column with mixed missing values and inconsistent string casing.",
        "tasks": [
          "Review the Data Science lessons relevant to this task and identify the required inputs and outputs.",
          "Fix a column with mixed missing values and inconsistent string casing.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Data Science concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Fix a column with mixed missing values and inconsistent string casing.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `.fillna()` for missing values and `.str.lower()` to standardize text."
      },
      {
        "title": "Test a hypothesis",
        "level": "Challenge",
        "scenario": "Determine if two groups have significantly different average purchase amounts.",
        "tasks": [
          "Review the Data Science lessons relevant to this task and identify the required inputs and outputs.",
          "Determine if two groups have significantly different average purchase amounts.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Data Science concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Determine if two groups have significantly different average purchase amounts.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Run an independent t-test with `scipy.stats.ttest_ind()`."
      }
    ],
    "quiz": [
      {
        "q": "Which Data Science concept best matches this task? Walk through the standard cycle: ask a question, gather data, clean it, analyze it, and communicate results.",
        "options": [
          "The data science workflow",
          "Jupyter notebooks",
          "Data types",
          "Loading data"
        ],
        "answer": 0,
        "explain": "The data science workflow: Walk through the standard cycle: ask a question, gather data, clean it, analyze it, and communicate results."
      },
      {
        "q": "Which Data Science concept best matches this task? Recognize numerical, categorical, ordinal, and datetime data types and why each requires different handling.",
        "options": [
          "Loading data",
          "Data types",
          "Exploratory analysis",
          "Descriptive statistics"
        ],
        "answer": 1,
        "explain": "Data types: Recognize numerical, categorical, ordinal, and datetime data types and why each requires different handling."
      },
      {
        "q": "Which Data Science concept best matches this task? Compute mean, median, standard deviation, and quartiles to summarize a dataset numerically.",
        "options": [
          "Distributions",
          "Sampling",
          "Descriptive statistics",
          "Hypothesis testing"
        ],
        "answer": 2,
        "explain": "Descriptive statistics: Compute mean, median, standard deviation, and quartiles to summarize a dataset numerically."
      },
      {
        "q": "Which Data Science concept best matches this task? Understand why a random sample can represent a population and the risks of sampling bias.",
        "options": [
          "Hypothesis testing",
          "Correlation vs causation",
          "Missing data",
          "Sampling"
        ],
        "answer": 3,
        "explain": "Sampling: Understand why a random sample can represent a population and the risks of sampling bias."
      },
      {
        "q": "Which Data Science concept best matches this task? Handle missing values with `.isna()`, `.dropna()`, or `.fillna()`, choosing an approach based on why data is missing.",
        "options": [
          "Missing data",
          "Outliers",
          "Feature engineering",
          "Joining datasets"
        ],
        "answer": 0,
        "explain": "Missing data: Handle missing values with `.isna()`, `.dropna()`, or `.fillna()`, choosing an approach based on why data is missing."
      },
      {
        "q": "Which Data Science concept best matches this task? Create new predictive columns, like extracting day-of-week from a date, to improve downstream analysis.",
        "options": [
          "Joining datasets",
          "Feature engineering",
          "Time series basics",
          "Matplotlib"
        ],
        "answer": 1,
        "explain": "Feature engineering: Create new predictive columns, like extracting day-of-week from a date, to improve downstream analysis."
      },
      {
        "q": "Which Data Science concept best matches this task? Build line, bar, and scatter plots with `matplotlib.pyplot` and customize titles, labels, and legends.",
        "options": [
          "Seaborn",
          "Dashboards",
          "Matplotlib",
          "Reporting"
        ],
        "answer": 2,
        "explain": "Matplotlib: Build line, bar, and scatter plots with `matplotlib.pyplot` and customize titles, labels, and legends."
      },
      {
        "q": "Which Data Science concept best matches this task? Assemble multiple charts into a simple dashboard using a tool like Streamlit or Plotly Dash.",
        "options": [
          "Reporting",
          "Case study project",
          "The data science workflow",
          "Dashboards"
        ],
        "answer": 3,
        "explain": "Dashboards: Assemble multiple charts into a simple dashboard using a tool like Streamlit or Plotly Dash."
      }
    ]
  },
  "numpy": {
    "labs": [
      {
        "title": "Create and reshape",
        "level": "Starter",
        "scenario": "Create a 1D array of 12 numbers and reshape it into a 3x4 matrix.",
        "tasks": [
          "Review the NumPy lessons relevant to this task and identify the required inputs and outputs.",
          "Create a 1D array of 12 numbers and reshape it into a 3x4 matrix.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which NumPy concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Create a 1D array of 12 numbers and reshape it into a 3x4 matrix.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `np.arange(12).reshape(3, 4)`."
      },
      {
        "title": "Filter with a mask",
        "level": "Core",
        "scenario": "Given an array of temperatures, select only the values above 30.",
        "tasks": [
          "Review the NumPy lessons relevant to this task and identify the required inputs and outputs.",
          "Given an array of temperatures, select only the values above 30.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which NumPy concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Given an array of temperatures, select only the values above 30.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use boolean indexing: `temps[temps > 30]`."
      },
      {
        "title": "Broadcast an operation",
        "level": "Challenge",
        "scenario": "Add a 1D array of column offsets to every row of a 2D matrix.",
        "tasks": [
          "Review the NumPy lessons relevant to this task and identify the required inputs and outputs.",
          "Add a 1D array of column offsets to every row of a 2D matrix.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which NumPy concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Add a 1D array of column offsets to every row of a 2D matrix.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Rely on NumPy broadcasting: `matrix + offsets`."
      }
    ],
    "quiz": [
      {
        "q": "Which NumPy concept best matches this task? Build arrays with `np.array()`, `np.zeros()`, `np.ones()`, and `np.arange()` for different initialization needs.",
        "options": [
          "Creating arrays",
          "dtypes",
          "Shapes",
          "Indexing"
        ],
        "answer": 0,
        "explain": "Creating arrays: Build arrays with `np.array()`, `np.zeros()`, `np.ones()`, and `np.arange()` for different initialization needs."
      },
      {
        "q": "Which NumPy concept best matches this task? Understand how `array.dtype` controls memory usage and precision, and convert types explicitly with `.astype()`.",
        "options": [
          "Shapes",
          "dtypes",
          "Indexing",
          "Slicing"
        ],
        "answer": 1,
        "explain": "dtypes: Understand how `array.dtype` controls memory usage and precision, and convert types explicitly with `.astype()`."
      },
      {
        "q": "Which NumPy concept best matches this task? Access elements and sub-arrays using integer indexing like `arr[0, 1]` for multi-dimensional arrays.",
        "options": [
          "Slicing",
          "Vectorized math",
          "Indexing",
          "Broadcasting"
        ],
        "answer": 2,
        "explain": "Indexing: Access elements and sub-arrays using integer indexing like `arr[0, 1]` for multi-dimensional arrays."
      },
      {
        "q": "Which NumPy concept best matches this task? Apply arithmetic directly to whole arrays, e.g. `arr * 2`, instead of writing explicit for-loops.",
        "options": [
          "Broadcasting",
          "Aggregations",
          "Boolean masks",
          "Vectorized math"
        ],
        "answer": 3,
        "explain": "Vectorized math: Apply arithmetic directly to whole arrays, e.g. `arr * 2`, instead of writing explicit for-loops."
      },
      {
        "q": "Which NumPy concept best matches this task? Compute summary values with `arr.sum()`, `arr.mean()`, and `arr.max(axis=0)` along a chosen axis.",
        "options": [
          "Aggregations",
          "Boolean masks",
          "Sorting",
          "Reshaping"
        ],
        "answer": 0,
        "explain": "Aggregations: Compute summary values with `arr.sum()`, `arr.mean()`, and `arr.max(axis=0)` along a chosen axis."
      },
      {
        "q": "Which NumPy concept best matches this task? Sort array values or indices with `np.sort()` and `np.argsort()`.",
        "options": [
          "Reshaping",
          "Sorting",
          "Stacking and splitting",
          "Random numbers"
        ],
        "answer": 1,
        "explain": "Sorting: Sort array values or indices with `np.sort()` and `np.argsort()`."
      },
      {
        "q": "Which NumPy concept best matches this task? Combine arrays with `np.vstack()`/`np.hstack()` and divide them with `np.split()`.",
        "options": [
          "Random numbers",
          "Linear algebra",
          "Stacking and splitting",
          "Performance"
        ],
        "answer": 2,
        "explain": "Stacking and splitting: Combine arrays with `np.vstack()`/`np.hstack()` and divide them with `np.split()`."
      },
      {
        "q": "Which NumPy concept best matches this task? Perform matrix multiplication with `@` or `np.dot()`, and solve systems of equations with `np.linalg.solve()`.",
        "options": [
          "Performance",
          "Creating arrays",
          "dtypes",
          "Linear algebra"
        ],
        "answer": 3,
        "explain": "Linear algebra: Perform matrix multiplication with `@` or `np.dot()`, and solve systems of equations with `np.linalg.solve()`."
      }
    ]
  },
  "pandas": {
    "labs": [
      {
        "title": "Load and select",
        "level": "Starter",
        "scenario": "Load a CSV of employee data and select only the name and salary columns for employees over 40.",
        "tasks": [
          "Review the Pandas lessons relevant to this task and identify the required inputs and outputs.",
          "Load a CSV of employee data and select only the name and salary columns for employees over 40.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Pandas concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Load a CSV of employee data and select only the name and salary columns for employees over 40.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Combine boolean filtering with column selection: `df.loc[df['age'] > 40, ['name', 'salary']]`."
      },
      {
        "title": "Clean missing values",
        "level": "Core",
        "scenario": "Fill missing salary values with the column's median.",
        "tasks": [
          "Review the Pandas lessons relevant to this task and identify the required inputs and outputs.",
          "Fill missing salary values with the column's median.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Pandas concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Fill missing salary values with the column's median.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `df['salary'].fillna(df['salary'].median())`."
      },
      {
        "title": "Group and aggregate",
        "level": "Challenge",
        "scenario": "Find the average salary per department.",
        "tasks": [
          "Review the Pandas lessons relevant to this task and identify the required inputs and outputs.",
          "Find the average salary per department.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Pandas concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Find the average salary per department.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `df.groupby('department')['salary'].mean()`."
      }
    ],
    "quiz": [
      {
        "q": "Which Pandas concept best matches this task? Understand a `Series` as a labeled 1D array and a `DataFrame` as a table made of aligned Series columns.",
        "options": [
          "Series and DataFrames",
          "Reading CSV/Excel",
          "Selecting data",
          "Filtering"
        ],
        "answer": 0,
        "explain": "Series and DataFrames: Understand a `Series` as a labeled 1D array and a `DataFrame` as a table made of aligned Series columns."
      },
      {
        "q": "Which Pandas concept best matches this task? Select columns and rows using `df['col']`, `df.loc[]` for label-based access, and `df.iloc[]` for position-based access.",
        "options": [
          "Filtering",
          "Selecting data",
          "Adding columns",
          "Missing values"
        ],
        "answer": 1,
        "explain": "Selecting data: Select columns and rows using `df['col']`, `df.loc[]` for label-based access, and `df.iloc[]` for position-based access."
      },
      {
        "q": "Which Pandas concept best matches this task? Detect and handle missing data with `.isna()`, `.dropna()`, and `.fillna()`.",
        "options": [
          "Duplicates",
          "Type conversion",
          "Missing values",
          "String operations"
        ],
        "answer": 2,
        "explain": "Missing values: Detect and handle missing data with `.isna()`, `.dropna()`, and `.fillna()`."
      },
      {
        "q": "Which Pandas concept best matches this task? Convert column types with `.astype()` and parse dates with `pd.to_datetime()`.",
        "options": [
          "String operations",
          "Dates",
          "GroupBy",
          "Type conversion"
        ],
        "answer": 3,
        "explain": "Type conversion: Convert column types with `.astype()` and parse dates with `pd.to_datetime()`."
      },
      {
        "q": "Which Pandas concept best matches this task? Aggregate data by category with `df.groupby('col').agg()` to compute per-group statistics.",
        "options": [
          "GroupBy",
          "Pivot tables",
          "Merging and joining",
          "Melt and stack"
        ],
        "answer": 0,
        "explain": "GroupBy: Aggregate data by category with `df.groupby('col').agg()` to compute per-group statistics."
      },
      {
        "q": "Which Pandas concept best matches this task? Combine two DataFrames on a shared key using `pd.merge()` with inner, left, right, or outer join types.",
        "options": [
          "Melt and stack",
          "Merging and joining",
          "Apply",
          "Summary statistics"
        ],
        "answer": 1,
        "explain": "Merging and joining: Combine two DataFrames on a shared key using `pd.merge()` with inner, left, right, or outer join types."
      },
      {
        "q": "Which Pandas concept best matches this task? Generate quick descriptive statistics for every column with `df.describe()`.",
        "options": [
          "Time series",
          "Plotting",
          "Summary statistics",
          "Exporting"
        ],
        "answer": 2,
        "explain": "Summary statistics: Generate quick descriptive statistics for every column with `df.describe()`."
      },
      {
        "q": "Which Pandas concept best matches this task? Create quick visualizations directly from a DataFrame using `df.plot()`, backed by matplotlib.",
        "options": [
          "Exporting",
          "Mini project",
          "Series and DataFrames",
          "Plotting"
        ],
        "answer": 3,
        "explain": "Plotting: Create quick visualizations directly from a DataFrame using `df.plot()`, backed by matplotlib."
      }
    ]
  },
  "machine-learning": {
    "labs": [
      {
        "title": "Train your first model",
        "level": "Starter",
        "scenario": "Train a logistic regression classifier on a labeled dataset and report its accuracy.",
        "tasks": [
          "Review the Machine Learning lessons relevant to this task and identify the required inputs and outputs.",
          "Train a logistic regression classifier on a labeled dataset and report its accuracy.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Machine Learning concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Train a logistic regression classifier on a labeled dataset and report its accuracy.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Split data with `train_test_split`, fit `LogisticRegression`, then score with `.score()`."
      },
      {
        "title": "Compare two models",
        "level": "Core",
        "scenario": "Train a decision tree and a random forest on the same data and compare their test accuracy.",
        "tasks": [
          "Review the Machine Learning lessons relevant to this task and identify the required inputs and outputs.",
          "Train a decision tree and a random forest on the same data and compare their test accuracy.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Machine Learning concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Train a decision tree and a random forest on the same data and compare their test accuracy.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use identical train/test splits for a fair comparison."
      },
      {
        "title": "Tune hyperparameters",
        "level": "Challenge",
        "scenario": "Find the best `max_depth` for a decision tree using grid search.",
        "tasks": [
          "Review the Machine Learning lessons relevant to this task and identify the required inputs and outputs.",
          "Find the best `max_depth` for a decision tree using grid search.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Machine Learning concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Find the best `max_depth` for a decision tree using grid search.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `GridSearchCV(DecisionTreeClassifier(), {'max_depth': [2,4,6,8]})`."
      }
    ],
    "quiz": [
      {
        "q": "Which Machine Learning concept best matches this task? Understand machine learning as algorithms that learn patterns from data rather than following explicit rules.",
        "options": [
          "What is ML",
          "Supervised vs unsupervised",
          "Train/test split",
          "Bias-variance"
        ],
        "answer": 0,
        "explain": "What is ML: Understand machine learning as algorithms that learn patterns from data rather than following explicit rules."
      },
      {
        "q": "Which Machine Learning concept best matches this task? Split a dataset with `train_test_split()` from scikit-learn to evaluate model performance on unseen data.",
        "options": [
          "Bias-variance",
          "Train/test split",
          "Metrics",
          "Linear regression"
        ],
        "answer": 1,
        "explain": "Train/test split: Split a dataset with `train_test_split()` from scikit-learn to evaluate model performance on unseen data."
      },
      {
        "q": "Which Machine Learning concept best matches this task? Fit a `LinearRegression` model to predict a continuous target and interpret its coefficients.",
        "options": [
          "Logistic regression",
          "Decision trees",
          "Linear regression",
          "Random forests"
        ],
        "answer": 2,
        "explain": "Linear regression: Fit a `LinearRegression` model to predict a continuous target and interpret its coefficients."
      },
      {
        "q": "Which Machine Learning concept best matches this task? Train a `DecisionTreeClassifier` and visualize how it splits data based on feature thresholds.",
        "options": [
          "Random forests",
          "Gradient boosting",
          "Feature engineering",
          "Decision trees"
        ],
        "answer": 3,
        "explain": "Decision trees: Train a `DecisionTreeClassifier` and visualize how it splits data based on feature thresholds."
      },
      {
        "q": "Which Machine Learning concept best matches this task? Create and transform input features, such as scaling numeric columns and encoding categorical ones with `OneHotEncoder`.",
        "options": [
          "Feature engineering",
          "Pipelines",
          "Cross-validation",
          "Hyperparameter tuning"
        ],
        "answer": 0,
        "explain": "Feature engineering: Create and transform input features, such as scaling numeric columns and encoding categorical ones with `OneHotEncoder`."
      },
      {
        "q": "Which Machine Learning concept best matches this task? Use `cross_val_score()` or `KFold` to get a more reliable estimate of model performance than a single train/test split.",
        "options": [
          "Hyperparameter tuning",
          "Cross-validation",
          "Imbalanced data",
          "Unsupervised learning"
        ],
        "answer": 1,
        "explain": "Cross-validation: Use `cross_val_score()` or `KFold` to get a more reliable estimate of model performance than a single train/test split."
      },
      {
        "q": "Which Machine Learning concept best matches this task? Apply clustering algorithms like `KMeans` to group unlabeled data into similar segments.",
        "options": [
          "Model interpretation",
          "Serving models",
          "Unsupervised learning",
          "Monitoring drift"
        ],
        "answer": 2,
        "explain": "Unsupervised learning: Apply clustering algorithms like `KMeans` to group unlabeled data into similar segments."
      },
      {
        "q": "Which Machine Learning concept best matches this task? Save a trained model with `joblib.dump()` and load it inside a FastAPI or Flask endpoint to serve predictions.",
        "options": [
          "Monitoring drift",
          "Capstone project",
          "What is ML",
          "Serving models"
        ],
        "answer": 3,
        "explain": "Serving models: Save a trained model with `joblib.dump()` and load it inside a FastAPI or Flask endpoint to serve predictions."
      }
    ]
  },
  "deep-learning": {
    "labs": [
      {
        "title": "Manual backprop",
        "level": "Starter",
        "scenario": "Compute gradients by hand for a 2-layer network with one hidden neuron and verify against PyTorch autograd.",
        "tasks": [
          "Review the Deep Learning lessons relevant to this task and identify the required inputs and outputs.",
          "Compute gradients by hand for a 2-layer network with one hidden neuron and verify against PyTorch autograd.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Deep Learning concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Compute gradients by hand for a 2-layer network with one hidden neuron and verify against PyTorch autograd.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use the chain rule layer by layer, then compare with loss.backward()."
      },
      {
        "title": "Optimizer shootout",
        "level": "Core",
        "scenario": "Train the same small model with SGD, Adam and RMSProp and plot their loss curves.",
        "tasks": [
          "Review the Deep Learning lessons relevant to this task and identify the required inputs and outputs.",
          "Train the same small model with SGD, Adam and RMSProp and plot their loss curves.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Deep Learning concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Train the same small model with SGD, Adam and RMSProp and plot their loss curves.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Keep learning rate and epochs fixed to isolate the optimizer's effect."
      },
      {
        "title": "Overfitting a CNN",
        "level": "Challenge",
        "scenario": "Deliberately overfit a CNN on 50 images, then apply dropout and weight decay to fix it.",
        "tasks": [
          "Review the Deep Learning lessons relevant to this task and identify the required inputs and outputs.",
          "Deliberately overfit a CNN on 50 images, then apply dropout and weight decay to fix it.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Deep Learning concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Deliberately overfit a CNN on 50 images, then apply dropout and weight decay to fix it.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Watch the gap between train and validation loss."
      }
    ],
    "quiz": [
      {
        "q": "Which Deep Learning concept best matches this task? Implement a single-layer perceptron by hand and see why linear units alone can't solve XOR-style problems.",
        "options": [
          "Perceptrons",
          "Activation functions",
          "Backpropagation",
          "Loss functions"
        ],
        "answer": 0,
        "explain": "Perceptrons: Implement a single-layer perceptron by hand and see why linear units alone can't solve XOR-style problems."
      },
      {
        "q": "Which Deep Learning concept best matches this task? Derive and code the chain rule manually to compute gradients through a small feedforward network.",
        "options": [
          "Loss functions",
          "Backpropagation",
          "Optimizers",
          "Datasets and loaders"
        ],
        "answer": 1,
        "explain": "Backpropagation: Derive and code the chain rule manually to compute gradients through a small feedforward network."
      },
      {
        "q": "Which Deep Learning concept best matches this task? Build a PyTorch Dataset and DataLoader with batching, shuffling and transforms for image data.",
        "options": [
          "Regularization",
          "Batch normalization",
          "Datasets and loaders",
          "Learning rate schedules"
        ],
        "answer": 2,
        "explain": "Datasets and loaders: Build a PyTorch Dataset and DataLoader with batching, shuffling and transforms for image data."
      },
      {
        "q": "Which Deep Learning concept best matches this task? Insert BatchNorm layers into a CNN and observe the effect on training stability and speed.",
        "options": [
          "Learning rate schedules",
          "GPU training",
          "CNNs",
          "Batch normalization"
        ],
        "answer": 3,
        "explain": "Batch normalization: Insert BatchNorm layers into a CNN and observe the effect on training stability and speed."
      },
      {
        "q": "Which Deep Learning concept best matches this task? Build a convolutional network with conv, pooling and stride to classify images end to end.",
        "options": [
          "CNNs",
          "RNNs and LSTMs",
          "Attention",
          "Transformers"
        ],
        "answer": 0,
        "explain": "CNNs: Build a convolutional network with conv, pooling and stride to classify images end to end."
      },
      {
        "q": "Which Deep Learning concept best matches this task? Code scaled dot-product attention from scratch and visualize attention weights over a sequence.",
        "options": [
          "Transformers",
          "Attention",
          "Autoencoders",
          "Transfer learning"
        ],
        "answer": 1,
        "explain": "Attention: Code scaled dot-product attention from scratch and visualize attention weights over a sequence."
      },
      {
        "q": "Which Deep Learning concept best matches this task? Load a pretrained ResNet, freeze early layers, and retrain the head on a new dataset.",
        "options": [
          "Fine-tuning",
          "Evaluation",
          "Transfer learning",
          "Deployment"
        ],
        "answer": 2,
        "explain": "Transfer learning: Load a pretrained ResNet, freeze early layers, and retrain the head on a new dataset."
      },
      {
        "q": "Which Deep Learning concept best matches this task? Compute accuracy, precision/recall, confusion matrices and ROC curves for a trained classifier.",
        "options": [
          "Deployment",
          "Project",
          "Perceptrons",
          "Evaluation"
        ],
        "answer": 3,
        "explain": "Evaluation: Compute accuracy, precision/recall, confusion matrices and ROC curves for a trained classifier."
      }
    ]
  }
};

export default set4;
