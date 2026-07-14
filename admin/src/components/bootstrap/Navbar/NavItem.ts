interface NavItemProps {
  id: string;
  label: string;
  additionalClass?: 'active' | 'disabled';
  href?: string;
}

export function NavItem(props: NavItemProps) {
  return `
<li class="nav-item" id="${props.id}">
    <a 
        class="nav-link ${props.additionalClass ? props.additionalClass : ''}" 
        ${props.href ? `href="${props.href}"` : ''}>
            ${props.label}
    </a>
</li>`;
}
