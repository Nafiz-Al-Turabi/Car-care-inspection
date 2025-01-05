import React, { useEffect } from "react";

const TermsAndConditions = () => {

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])
    return (
        <div className="min-h-screen pt-32 pb-20">
            <div className="max-w-[1320px] mx-auto text-justify md:text-left bg-white px-4 2xl:px-0">
                <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                    Terms and Conditions
                </h1>
                <p className="text-gray-600 mb-4">
                    Welcome to Global Inspection Hub. These terms and conditions outline
                    the rules and regulations for the use of our website and services.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Acceptance of Terms
                </h2>
                <p className="text-gray-600 mb-6">
                    By accessing this website, you agree to be bound by these terms and
                    conditions, all applicable laws, and regulations, and agree that you
                    are responsible for compliance with any applicable local laws. If you
                    do not agree with any of these terms, you are prohibited from using
                    or accessing this site.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">Use License</h2>
                <p className="text-gray-600 mb-4">
                    Permission is granted to temporarily download one copy of the
                    materials (information or software) on Global Inspection Hub's website
                    for personal, non-commercial transitory viewing only. This is the
                    grant of a license, not a transfer of title, and under this license
                    you may not:
                </p>
                <ul className="list-disc list-inside text-gray-600 mb-6">
                    <li>Modify or copy the materials.</li>
                    <li>
                        Use the materials for any commercial purpose, or for any public
                        display (commercial or non-commercial).
                    </li>
                    <li>
                        Attempt to decompile or reverse engineer any software contained on
                        Global Inspection Hub's website.
                    </li>
                    <li>
                        Remove any copyright or other proprietary notations from the
                        materials.
                    </li>
                    <li>
                        Transfer the materials to another person or "mirror" the materials
                        on any other server.
                    </li>
                </ul>
                <p className="text-gray-600 mb-6">
                    This license shall automatically terminate if you violate any of
                    these restrictions and may be terminated by Global Inspection Hub at
                    any time. Upon terminating your viewing of these materials or upon
                    the termination of this license, you must destroy any downloaded
                    materials in your possession whether in electronic or printed format.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">Disclaimer</h2>
                <p className="text-gray-600 mb-6">
                    The materials on Global Inspection Hub's website are provided on an
                    'as is' basis. Global Inspection Hub makes no warranties, expressed
                    or implied, and hereby disclaims and negates all other warranties
                    including, without limitation, implied warranties or conditions of
                    merchantability, fitness for a particular purpose, or non-infringement
                    of intellectual property or other violation of rights.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">Limitations</h2>
                <p className="text-gray-600 mb-6">
                    In no event shall Global Inspection Hub or its suppliers be liable
                    for any damages (including, without limitation, damages for loss of
                    data or profit, or due to business interruption) arising out of the
                    use or inability to use the materials on Global Inspection Hub's
                    website, even if Global Inspection Hub or a Global Inspection Hub
                    authorized representative has been notified orally or in writing of
                    the possibility of such damage. Because some jurisdictions do not
                    allow limitations on implied warranties, or limitations of liability
                    for consequential or incidental damages, these limitations may not
                    apply to you.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Accuracy of Materials
                </h2>
                <p className="text-gray-600 mb-6">
                    The materials appearing on Global Inspection Hub's website could
                    include technical, typographical, or photographic errors. Global
                    Inspection Hub does not warrant that any of the materials on its
                    website are accurate, complete, or current. Global Inspection Hub may
                    make changes to the materials contained on its website at any time
                    without notice. However, Global Inspection Hub does not make any
                    commitment to update the materials.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">Links</h2>
                <p className="text-gray-600 mb-6">
                    Global Inspection Hub has not reviewed all of the sites linked to its
                    website and is not responsible for the contents of any such linked
                    site. The inclusion of any link does not imply endorsement by Global
                    Inspection Hub of the site. Use of any such linked website is at the
                    user's own risk.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">Modifications</h2>
                <p className="text-gray-600 mb-6">
                    Global Inspection Hub may revise these terms of service for its
                    website at any time without notice. By using this website you are
                    agreeing to be bound by the then-current version of these terms of
                    service.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">Governing Law</h2>
                <p className="text-gray-600 mb-6">
                    These terms and conditions are governed by and construed in
                    accordance with the laws of [Your Country/State] and you irrevocably
                    submit to the exclusive jurisdiction of the courts in that State or
                    location.
                </p>
                
                <h2 className="text-3xl font-semibold text-gray-800 mb-4">Refund Policy</h2>
                <p className="text-gray-600 mb-6">
                    All payments are non-refundable.
                </p>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">Contact Us</h2>
                <p className="text-gray-600">
                    If you have any questions about these Terms, please contact us via
                    phone, chat, or email.
                </p>
            </div>
        </div>
    );
};

export default TermsAndConditions;
