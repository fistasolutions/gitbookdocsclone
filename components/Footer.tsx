import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="py-12 lg:py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

                        {/* 1st Column: Logo, Documentation, Company */}
                        <div className="space-y-8">
                            {/* Logo */}
                            <div className="flex items-center space-x-2">
                                <img src="/gitbook-icon.webp" alt="GitBook Logo" className="w-8 h-8" />
                                <span className="text-black font-bold text-xl">GITBOOK</span>
                            </div>

                            {/* Documentation Section */}
                            <div className="space-y-4">
                                <h3 className="text-gray-900 font-semibold text-sm">Documentation</h3>
                                <ul className="space-y-3">
                                    <li>
                                        <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                            GitBook product docs
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                            GitBook developer docs
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                            GitBook guides
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            {/* Company Section */}
                            <div className="space-y-4">
                                <h3 className="text-gray-900 font-semibold text-sm">Company</h3>
                                <ul className="space-y-3">
                                    <li>
                                        <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                            About
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                            Careers
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                            Contact and support
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                            Terms of service
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                            Privacy statement
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* 2nd Column: Product */}
                        <div className="space-y-4">
                            <h3 className="text-gray-900 font-semibold text-sm">Product</h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Published docs
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        API docs
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Internal docs
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Enterprise
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Open Source
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Customer showcase
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Preview docs
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Product tour
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Pricing
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* 3rd Column: Features */}
                        <div className="space-y-4">
                            <h3 className="text-gray-900 font-semibold text-sm">Features</h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Authenticated access
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Git Sync
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        GitBook AI
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Integrations
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* 4th Column: Resources */}
                        <div className="space-y-4">
                            <h3 className="text-gray-900 font-semibold text-sm">Resources</h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Blog
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Videos
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Events
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Help center
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Changelog
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Status
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Security and compliance
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                                        Newsletter
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-200 py-8">
                    {/* Compliance Images */}
                    <div className="flex justify-center space-x-6 mb-6">
                        <img src="/iso.png" alt="ISO" className="w-16 h-16" />
                        <img src="/1-footer.svg" alt="AICPA" className="w-16 h-16" />
                    </div>

                    {/* Bottom Text */}
                    <div className="text-center space-y-2">
                        <p className="text-sm text-gray-500">
                            © 2025 Copyright GitBook INC.
                        </p>
                        <p className="text-sm text-gray-500">
                            440 N Barranca Ave #1171, Covina, CA 91723, USA. EIN: 320502699
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;