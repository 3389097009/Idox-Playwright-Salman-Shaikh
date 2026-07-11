import {
  resourcesLinks,
  platformLinks,
  communityLinks,
} from "../constants";

const Footer = () => {
  return (
    <footer
      className="mt-20 border-t py-10 border-neutral-700"
      data-testid="footer"
    >
      <div
        className="grid grid-cols-2 lg:grid-cols-3 gap-4"
        data-testid="footer-container"
      >
        {/* Resources */}
        <div data-testid="resources-section">
          <h3
            className="text-md font-semibold mb-4"
            data-testid="resources-heading"
          >
            Resources
          </h3>

          <ul
            className="space-y-2"
            data-testid="resources-list"
          >
            {resourcesLinks.map((link, index) => (
              <li
                key={index}
                data-testid={`resources-item-${index}`}
              >
                <a
                  href={link.href}
                  className="text-neutral-300 hover:text-white"
                  data-testid={`resources-link-${index}`}
                  aria-label={link.text}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Platform */}
        <div data-testid="platform-section">
          <h3
            className="text-md font-semibold mb-4"
            data-testid="platform-heading"
          >
            Platform
          </h3>

          <ul
            className="space-y-2"
            data-testid="platform-list"
          >
            {platformLinks.map((link, index) => (
              <li
                key={index}
                data-testid={`platform-item-${index}`}
              >
                <a
                  href={link.href}
                  className="text-neutral-300 hover:text-white"
                  data-testid={`platform-link-${index}`}
                  aria-label={link.text}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Community */}
        <div data-testid="community-section">
          <h3
            className="text-md font-semibold mb-4"
            data-testid="community-heading"
          >
            Community
          </h3>

          <ul
            className="space-y-2"
            data-testid="community-list"
          >
            {communityLinks.map((link, index) => (
              <li
                key={index}
                data-testid={`community-item-${index}`}
              >
                <a
                  href={link.href}
                  className="text-neutral-300 hover:text-white"
                  data-testid={`community-link-${index}`}
                  aria-label={link.text}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;