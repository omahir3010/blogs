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
  { name: 'Git', url: 'https://git-scm.com/', icon: git, text: 'Track every change, work in parallel without overwriting each other, and keep software reliable.' },
  { name: 'GitHub', url: 'https://github.com/', icon: github, darkIcon: githubDark, text: 'The shared home for your code, where teams collaborate, review and manage delivery.' },
  { name: 'Docker', url: 'https://www.docker.com/', icon: docker, text: 'Package an application with everything it needs, so it runs the same way everywhere.' },
  { name: 'Jenkins', url: 'https://www.jenkins.io/', icon: jenkins, text: 'Automate building, testing and deploying to ship features and fixes faster.' },
  { name: 'Amazon Web Services', url: 'https://aws.amazon.com/', icon: aws, darkIcon: awsDark, text: 'On-demand compute, storage and more, with no physical servers to manage.' },
  { name: 'Kubernetes', url: 'https://kubernetes.io/', icon: kube, text: 'Run containers reliably: scale them easily and recover automatically from failures.' },
  { name: 'Terraform', url: 'https://www.terraform.io/', icon: terraform, text: 'Infrastructure as Code: define and manage your environments in version-controlled files.' },
];
