import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

// fill this with your actual GitHub info, for example:
export const gitConfig = {
  user: 'fuma-nama',
  repo: 'fumadocs',
  branch: 'main',
};

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { 
      children: <div className='flex flex-row gap-5 justify-center items-center mr-5'><img src="/favicon.ico" alt="Logo" className="size-10 rounded-sm" />
      <a href="https://telva-page.vercel.app/">Web</a>
      <a href="https://npmx.dev/package/telva">NPM</a>
      </div>,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
