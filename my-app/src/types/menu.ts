export interface MegaMenuColumn {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
}

export interface MegaMenu {
  columns: MegaMenuColumn[];
  featuredProduct?: {
    name: string;
    image: string;
    href: string;
  };
}

export interface MenuItem {
  label: string;
  href: string;
  children?: MenuItem[];
  megaMenu?: MegaMenu;
}
