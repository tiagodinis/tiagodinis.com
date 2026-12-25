/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
  async redirects() {
    return [
      {
        // Raw bootstrap script used by the command on /setup:
        //   curl -fsSL https://tiagodinis.com/setup.sh | bash -s -- --yes
        source: "/setup.sh",
        destination:
          "https://raw.githubusercontent.com/tiagodinis/dotfiles/master/bootstrap.sh",
        permanent: false,
      },
    ]
  },
}

module.exports = nextConfig
