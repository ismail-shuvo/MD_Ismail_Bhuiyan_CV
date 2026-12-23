interface SkillsGridProps {
  skills: string[]
}

const iconMap: Record<string, string> = {
  'aws': '/icons/cloud/aws.webp',
  'digitalocean': '/icons/cloud/digitalocean.svg',
  'hetzner': '/icons/cloud/hetzner.svg',
  'contabo': '/icons/cloud/contabo.png',
  'g-core labs': '/icons/cloud/gcore.svg',
  'cloudflare': '/icons/cloud/cloudflare.svg',

  'jenkins': '/icons/cicd/jenkins.svg',
  'gitlab ci/cd': '/icons/cicd/gitlab.svg',
  'gitlab': '/icons/cicd/gitlab.svg',
  'github actions': '/icons/cicd/github-actions.svg',
  'terraform': '/icons/cicd/terraform.svg',
  'ansible': '/icons/cicd/ansible.svg',
  'bash': '/icons/programming/bash.svg',
  'powershell': '/icons/programming/powershell.png',
  'gitops': '/icons/programming/git.svg',
  'argo cd': '/icons/cicd/argo.svg',

  'docker': '/icons/containers/docker.svg',
  'kubernetes': '/icons/containers/kubernetes.svg',
  'docker swarm': '/icons/containers/docker-swarm.png',
  'helm': '/icons/containers/helm.svg',
  'headlamp': '/icons/containers/headlamp.png',

  'prometheus': '/icons/monitoring/prometheus.svg',
  'grafana': '/icons/monitoring/grafana.svg',
  'elasticsearch': '/icons/monitoring/elasticsearch.svg',
  'logstash': '/icons/monitoring/logstash.svg',
  'kibana': '/icons/monitoring/kibana.svg',
  'elastic apm': '/icons/monitoring/elastic.svg',
  'opentelemetry': '/icons/monitoring/opentelemetry.svg',

  'docker scout': '/icons/security/docker-scout.jpg',
  'defectdojo': '/icons/security/defectdojo.png',
  'sonarqube': '/icons/security/sonarqube.svg',

  'mlflow': '/icons/mlops/mlflow.png',

  'rhel': '/icons/linux/redhat.svg',
  'ubuntu': '/icons/linux/ubuntu.svg',
  'nginx': '/icons/linux/nginx.svg',
  'apache': '/icons/linux/apache.svg',
  'openvpn': '/icons/linux/openvpn.svg',
  'ovirt': '/icons/linux/ovirt.png',

  'postgresql': '/icons/databases/postgresql.svg',
  'mysql': '/icons/databases/mysql.svg',
  'mongodb': '/icons/databases/mongodb.svg',
  'redis': '/icons/databases/redis.svg',
  'apache cassandra': '/icons/databases/cassandra.svg',
  'minio': '/icons/databases/minio.svg',
  'pgbouncer': '/icons/databases/pgbouncer.jpg',

  'python': '/icons/programming/python.svg',
  'git': '/icons/programming/git.svg',
  'github': '/icons/programming/github.svg',
}

function getIcon(name: string): string | undefined {
  const normalized = name.trim().toLowerCase()

  const match = Object.keys(iconMap).find(
    key =>
      normalized === key ||
      normalized.startsWith(`${key} `) ||
      normalized.startsWith(`${key} (`)
  )

  return match ? iconMap[match] : undefined
}

export default function SkillsGrid({ skills }: SkillsGridProps) {
  const categories = skills
    .map(skill => {
      const separator = skill.indexOf(':')

      if (separator === -1) {
        return null
      }

      const category = skill.slice(0, separator).replace(/\*\*/g, '').trim()
      const technologies = skill
        .slice(separator + 1)
        .split('·')
        .map(item => item.replace(/\*\*/g, '').trim())
        .filter(Boolean)

      return { category, technologies }
    })
    .filter(
      (item): item is { category: string; technologies: string[] } =>
        item !== null && item.technologies.length > 0
    )

  return (
    <div className="skills-categories">
      {categories.map(({ category, technologies }) => (
        <section className="skill-category" key={category}>
          <h3 className="skill-category-title">{category}</h3>

          <div className="skill-items">
            {technologies.map((technology, index) => {
              const icon = getIcon(technology)

              return (
                <div className="skill-item" key={`${technology}-${index}`}>
                  {icon && (
                    <img
                      className="skill-icon"
                      src={icon}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                    />
                  )}

                  <span>{technology}</span>
                </div>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
