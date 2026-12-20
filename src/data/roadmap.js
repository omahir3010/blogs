import git from '../../public/images/icon-git.svg';
import github from '../../public/images/github-mark.svg';
import githubDark from '../../public/images/icon-github.svg';
import docker from '../../public/images/icon-docker.svg';
import jenkins from '../../public/images/icon-jenkins.svg';
import aws from '../../public/images/icon-aws-dark.svg';
import awsDark from '../../public/images/icon-aws-light.svg';
import kube from '../../public/images/icon-kube.svg';
import terraform from '../../public/images/icon-terraform.svg';

export const ROADMAP = [
  { name: 'Git', url: 'https://git-scm.com/', icon: git, text: "Git is like a smart tool for teams of people working on computer code, helping them to keep track of changes they make, work together without stepping on each other's toes, and make sure the software they're building stays reliable and up-to-date." },
  { name: 'GitHub', url: 'https://github.com/', icon: github, darkIcon: githubDark, text: "GitHub is really important in DevOps because it's like a shared space online where teams can store and work on their code together, making it easier for everyone to collaborate and manage the development process." },
  { name: 'Docker', url: 'https://www.docker.com/', icon: docker, iconClass: 'w-14 shrink-0', text: 'Docker is like a magic box for software that lets developers put their programs and all the things those programs need to run, so they work the same way no matter where you use them.' },
  { name: 'Jenkins', url: 'https://www.jenkins.io/', icon: jenkins, text: 'Jenkins is like a helpful assistant for developers that automates and organizes the process of building, testing, and deploying software, making it easier and faster to deliver new features and updates.' },
  { name: 'Amazon Web Services', url: 'https://aws.amazon.com/', icon: aws, darkIcon: awsDark, small: true, narrowIcon: true, text: 'In Simple words, AWS is like an online toolkit providing various computer services, helping businesses run their websites and applications without managing physical servers.' },
  { name: 'Kubernetes', url: 'https://kubernetes.io/', icon: kube, small: true, text: 'Kubernetes is like a control system for applications. It helps organize and manage the deployment of software, ensuring it runs reliably, can scale easily, and recovers automatically if something goes wrong.' },
  { name: 'Terraform', url: 'https://www.terraform.io/', icon: terraform, small: true, text: 'Terraform is an infrastructure automation tool (Infrastructure as Code) that uses code to define and manage the setup of your computing resources across different environments.' },
];
