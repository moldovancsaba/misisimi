import { redirect } from 'next/navigation';
import registry from '../../comic-issues.json';

export default function RootPage() {
  const latest = registry.filter(issue => issue.status === 'published').sort((a,b) => b.published.localeCompare(a.published) || b.number - a.number)[0];
  redirect(latest ? `/issue/${latest.number}` : '/issues');
}
