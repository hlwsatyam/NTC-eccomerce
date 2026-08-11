import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Breadcrumb from "./Breadcrumb";

const PolicyLayout = ({
  mainTitle,
  page,
  title,
  lastUpdated,
  intro,
  sections,
}) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const renderBlock = (block, idx) => {
    switch (block.type) {
      case "h":
        return (
          <h3
            key={idx}
            className="text-xl font-semibold text-gray-800 mt-8 mb-3"
          >
            {block.text}
          </h3>
        );
      case "ul":
        return (
          <ul key={idx} className="list-disc pl-6 space-y-2 mb-4">
            {block.items.map((item, i) => (
              <li key={i} className="text-base text-gray-600 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        );
      case "ol":
        return (
          <ol key={idx} className="list-decimal pl-6 space-y-2 mb-4">
            {block.items.map((item, i) => (
              <li key={i} className="text-base text-gray-600 leading-relaxed">
                {item}
              </li>
            ))}
          </ol>
        );
      case "note":
        return (
          <div
            key={idx}
            className="border-l-4 border-orange-500 bg-orange-50 rounded-r p-4 mb-4"
          >
            <p className="text-base text-gray-700 leading-relaxed">
              <span className="font-semibold text-orange-700">
                Important:{" "}
              </span>
              {block.text}
            </p>
          </div>
        );
      case "p":
      default:
        return (
          <p key={idx} className="text-base text-gray-600 leading-relaxed mb-4">
            {block.text}
          </p>
        );
    }
  };

  return (
    <div>
      <Header />
      <Breadcrumb mainTitle={mainTitle} page={page} />
      <div className="w-[95%] sm:w-11/12 mx-auto my-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Table of Contents Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-sm shadow-[0_0_20px_rgba(0,0,0,0.05)] p-6 max-h-[80vh] overflow-y-auto">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">
                Table of Contents
              </h3>
              <nav>
                <ul className="space-y-1 border-l-2 border-gray-100">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block py-1.5 pl-4 text-sm text-gray-600 hover:text-orange-600 hover:border-l-2 hover:border-orange-500 -ml-0.5 transition-colors"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500 leading-relaxed">
                  Need help? Contact our support team at{" "}
                  <a
                    href="mailto:support@ntc.com"
                    className="text-orange-600 hover:underline"
                  >
                    support@ntc.com
                  </a>
                </p>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="rounded-sm shadow-[0_0_20px_rgba(0,0,0,0.05)] p-6 sm:p-10">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 uppercase tracking-wide">
                {title}
              </h1>
              <p className="text-sm text-gray-500 mb-8">
                Last updated: {lastUpdated}
              </p>

              {intro && (
                <div className="mb-8">{renderBlock(intro, "intro")}</div>
              )}

              {sections.map((section) => (
                <section key={section.id} id={section.id} className="mb-8">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-start gap-2">
                    <span className="text-orange-500">▪</span>
                    {section.title}
                  </h2>
                  <div className="pl-0 sm:pl-4">
                    {section.blocks.map((block, idx) =>
                      renderBlock(block, idx)
                    )}
                  </div>
                </section>
              ))}

              <div className="mt-10 pt-6 border-t border-gray-200 text-sm text-gray-500">
                <p>
                  © {new Date().getFullYear()} NTC Marketplace. All rights
                  reserved. This document is for informational purposes and
                  does not constitute legal advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PolicyLayout;
