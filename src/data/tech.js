// Logos live in public/images/tech.
const file = (name) => require(`../../public/images/tech/${name}.svg`);

// [logo file, label, what to look for in a post's title and tags]
const TECH = [
  ['s3', 'Amazon S3', /\bS3\b/i],
  ['apigateway', 'Amazon API Gateway', /API Gateway/i],
  ['lambda', 'AWS Lambda', /Lambda/i],
  ['cloudfront', 'Amazon CloudFront', /CloudFront/i],
  ['route53', 'Amazon Route 53', /Route ?53/i],
  ['dynamodb', 'Amazon DynamoDB', /DynamoDB/i],
  ['codepipeline', 'AWS CodePipeline', /CodePipeline/i],
  ['codebuild', 'AWS CodeBuild', /CodeBuild/i],
  ['cognito', 'Amazon Cognito', /Cognito|Congito/i],
  ['amplify', 'AWS Amplify', /Amplify/i],
  ['bedrock', 'Amazon Bedrock', /Bedrock/i],
  ['github', 'GitHub', /GitHub(?! Actions)/i],
  ['githubactions', 'GitHub Actions', /GitHub Actions/i],
  ['jenkins', 'Jenkins', /Jenkins/i],
  ['terraform', 'Terraform', /Terraform/i],
  ['vue', 'Vue.js', /Vue/i],
  ['react', 'React', /React/i],
  ['nodejs', 'Node.js', /Node\.?js/i],
  ['apache', 'Apache VTL', /Apache|\bVTL\b/i],
  ['claude', 'Claude', /Claude/i],
  ['gemini', 'Google Gemini', /Gemini/i],
  ['mcp', 'Model Context Protocol', /\bMCP\b/i],
  ['jira', 'Jira', /Jira/i],
  ['aws', 'AWS', /\bAWS\b/],
];

// Tech a post covers that its title and tags don't name.
const EXTRA = {
  666: 'S3 CloudFront Route53 API Gateway Lambda DynamoDB GitHub Actions Vue Node.js',
  3333: 'Jira GitHub',
};

export function techFor(blog) {
  const text = [blog.subtitle, ...blog.services, EXTRA[blog.path] || ''].join(' , ');
  const found = TECH.filter(([, , pattern]) => pattern.test(text));
  // The generic AWS logo is only useful when no specific AWS service matched.
  const hasService = found.some(([, label]) => /^(Amazon|AWS )/.test(label));
  return found
    .filter(([name]) => !(name === 'aws' && hasService))
    .map(([name, label]) => ({ name, label, src: file(name) }));
}
