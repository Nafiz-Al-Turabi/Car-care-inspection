import React, { useEffect } from "react";

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])
    
    return (
        <div className="min-h-screen px-6 pt-32 pb-20">
            <div className="max-w-[1320px] mx-auto bg-white 2xl:px-0">
                <h1 className="text-3xl text-center font-bold text-gray-800 mb-6">
                    Privacy Policy
                </h1>
                <p className="text-gray-600 mb-4">
                    We are committed to protecting your privacy and ensuring the security
                    of your personal information. This Privacy Policy outlines how we
                    collect, use, disclose, and safeguard your data when you visit our
                    website and use our services.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Information We Collect
                </h2>
                <ul className="text-gray-600 mb-6">
                    <li>
                        <strong>Personal Information:</strong> Name, email address, contact
                        preferences.
                    </li>
                    <li>
                        <strong>Usage Data:</strong> Information about your interactions
                        with our website, including pages visited and time spent on the
                        site.
                    </li>
                    <li>
                        <strong>Technical Data:</strong> IP address, browser type,
                        operating system, and other technical details.
                    </li>
                    <li>
                        <strong>Vehicle Information:</strong> VIN (Vehicle Identification
                        Number), vehicle history details, and any other relevant vehicle
                        data.
                    </li>
                </ul>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    How We Use Your Information
                </h2>
                <ul className="text-gray-600 mb-6">
                    <li>
                        <strong>Providing Services:</strong> To generate and deliver
                        comprehensive vehicle history reports.
                    </li>
                    <li>
                        <strong>Improving Services:</strong> To understand how users
                        interact with our site and to enhance the user experience.
                    </li>
                    <li>
                        <strong>Communication:</strong> To respond to your inquiries,
                        provide customer support, and send updates about our services.
                    </li>
                    <li>
                        <strong>Marketing:</strong> With your consent, to send promotional
                        materials and updates about our offerings.
                    </li>
                    <li>
                        <strong>Legal Compliance:</strong> To comply with legal obligations
                        and protect against potential fraud.
                    </li>
                </ul>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Protection of Personal Information
                </h2>
                <p className="text-gray-600 mb-6">
                    We implement robust security measures to protect your personal data,
                    including encryption and secure servers. We regularly review our
                    security practices to ensure your information is safe.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Client Confidentiality
                </h2>
                <p className="text-gray-600 mb-6">
                    We do not disclose or sell your personal information to any third
                    party under any circumstances. Your data is used solely for the
                    purposes outlined in this policy.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Cookies and Tracking Technologies
                </h2>
                <p className="text-gray-600 mb-6">
                    We use cookies and similar tracking technologies to enhance your
                    experience on our website. Cookies help us understand site usage,
                    improve security, and provide personalized content. You can control
                    cookie preferences through your browser settings.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Third-Party Services
                </h2>
                <p className="text-gray-600 mb-6">
                    We may use third-party services to improve our offerings and
                    personalize your experience. These third parties are bound by
                    confidentiality agreements and are prohibited from using your
                    personal information for any other purposes.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Data Retention
                </h2>
                <p className="text-gray-600 mb-6">
                    We retain your personal information only for as long as necessary to
                    fulfill the purposes outlined in this policy. Once your data is no
                    longer needed, we will securely delete or anonymize it.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Children's Privacy
                </h2>
                <p className="text-gray-600 mb-6">
                    Our services are not intended for individuals under the age of 13. We
                    do not knowingly collect personal information from children. If we
                    become aware of any such data, we will promptly delete it.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Changes to Privacy Policy
                </h2>
                <p className="text-gray-600 mb-6">
                    We may update this Privacy Policy from time to time. Any changes will
                    be posted on this page with a new revision date. We will notify you
                    of significant changes via email or a prominent notice on our
                    website.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">Contact Us</h2>
                <p className="text-gray-600">
                    If you have any questions, concerns, or suggestions regarding our
                    privacy policy or services, please don't hesitate to contact us via
                    phone, chat, or email.
                </p>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
