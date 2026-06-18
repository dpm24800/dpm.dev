import { useEffect, useState } from "react";

const sections = [
  "home",
  "about",
  "skills",
  "projects",
  "contact"
];

function SectionIndicator() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const current = sections.find((section) => {
        const element = document.getElementById(section);

        if (!element) return false;

        const rect = element.getBoundingClientRect();

        return rect.top <= 200 && rect.bottom >= 200;
      });

      if (current) {
        setActive(current);
      }
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
      {sections.map((section) => (
        <a
          key={section}
          href={`#${section}`}
          className="group flex items-center gap-3"
        >
          {/* <span
            className={`
              w-3 h-3 rounded-full transition-all
              ${
                active === section
                  ? "bg-violet-600 scale-125"
                  : "bg-gray-400"
              }
            `}
          /> */}

          {/* <span
            className={`
                rounded-full transition-all duration-300
                ${
                active === section
                    ? "h-10 w-1.5 bg-violet-600"
                    : "h-5 w-1 bg-gray-300 dark:bg-gray-700"
                }
            `}
            />

          <span
            className={`
              text-sm capitalize opacity-0
              group-hover:opacity-100
              transition
              whitespace-nowrap
            `}
          >
            {section}
          </span> */}

          <span
            className={`
                rounded-full transition-all duration-300
                ${
                active === section
                    ? "h-10 w-1.5 bg-violet-600"
                    : "h-5 w-1 bg-gray-300 dark:bg-gray-700"
                }
            `}
            />

            <span
            className="
                text-sm capitalize
                text-gray-600 dark:text-gray-400
                opacity-0 group-hover:opacity-100
                transition
                whitespace-nowrap
            "
            >
            {section}
            </span>

        </a>
      ))}
    </div>
  );
}

export default SectionIndicator;