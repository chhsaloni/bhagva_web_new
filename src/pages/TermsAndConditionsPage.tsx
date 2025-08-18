
const TermsAndConditions: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl  text-black mb-6">
                Terms & Conditions
            </h1>
            <p className="text-secondary mb-4">
                When someone asks, “Do Hindus believe in one God or many?”, the short answer is: both — and neither — depending on how you look at it. Hinduism’s view of the Divine is as vast and layered as the universe itself, offering multiple ways to understand and connect with God.
            </p>

            {/* Section 1 */}
            <h2 className="text-xl text-secondary mt-8 mb-2">1. Acceptance of Terms</h2>
            <p className="text-secondary mb-4">
                Thank you for choosing BHAGVA. These Terms of Service (&quot;Terms&quot;) govern your access to
                and use of the BHAGVA website at www.bhagva.in (the “Site”), as well as any associated
                mobile or software applications (collectively, the “BHAGVA Platform”) and all related
                features, services, and functionalities (collectively, the “Services”).
                These Terms apply to all current and future users of BHAGVA, including, but not limited to,
                users who manage business listings through the &#39;Business Page&#39; feature.
                Please read these Terms carefully. By accessing or using the BHAGVA Platform, you
                acknowledge that you have read, understood, and agreed to be legally bound by these Terms,
                forming a binding agreement with BHAGVA-ONTECH PRIVATE LIMITED and/or its
                affiliates (collectively referred to as &quot;BHAGVA&quot;). If you do not agree to these Terms or are
                legally unable to be bound by them, you may not use the Services.
                our use of the BHAGVA Platform is at your own risk, and you may encounter content that
                you find objectionable or inappropriate.
                To use the Services, you must accept these Terms. You can do so by:
                Clicking “Accept” or “Agree” where this option is presented in the user interface; or
                Continuing to use the Services, in which case your use will be considered acceptance of these
                Terms.
            </p>

            {/* Section 2 */}
            <h2 className=" text-lg mb-4 text-secondary">II. Definitions</h2>

            <div className="space-y-4 pl-4">
                {/* 1. Customer */}
                <div>
                    <p >1. Customer</p>
                    <p className="leading-relaxed text-secondary">
                        The terms “Customer,” “You,” or “Your” refer to any individual or
                        entity using the Services. A Customer is someone who accesses or
                        uses the BHAGVA Platform to share, display, host, publish,
                        transact, or upload information, views, or images. This includes
                        individuals who jointly use the Services, such as those managing
                        business listings through the <span className="italic">Business Page</span> or
                        other related features.
                    </p>
                </div>

                {/* 2. Content */}
                <div className="text-secondary">
                    <p >2. Content</p>
                    <div className="space-y-2 leading-relaxed text-secondary">
                        <p>
                            2.1 “Content” refers to all types of data and information made
                            available through the Services, including but not limited to
                            reviews, images, photos, audio, videos, location data, and details
                            about nearby places.
                        </p>
                        <p>
                            2.2 <span >Your Content</span> (also referred to
                            as “Customer Content”) includes any content you upload, post,
                            share, or transmit through the Services. This may include reviews,
                            ratings, likes, messages, chat conversations, profile information,
                            and any material displayed publicly or within your account.
                        </p>
                        <p>
                            2.3 <span >BHAGVA Content</span> means content
                            created or provided by BHAGVA in connection with the Services.
                            This includes visual elements, graphics, design, interactive
                            features, software, reports, aggregated data, and other
                            proprietary components, excluding Your Content and Third-Party
                            Content.
                        </p>
                        <p>
                            2.4 <span >Third-Party Content</span> refers to
                            content originating from sources other than BHAGVA or its users
                            but made available through the Services.
                        </p>
                    </div>
                </div>

                {/* 3. Promise Time */}
                <div>
                    <p className="text-secondary">3. Promise Time</p>
                    <p className="leading-relaxed text-secondary">
                        The duration between order acceptance by the Merchant Partner and
                        the Delivery Partner arriving within a 100-meter radius of your
                        delivery location or the first security checkpoint, whichever is
                        farther.
                    </p>
                </div>

                {/* 4. Coupon */}
                <div>
                    <p className="text-secondary">4. Coupon</p>
                    <p className="leading-relaxed text-secondary">
                        A one-time use code issued by BHAGVA for delays beyond the Promise
                        Time, subject to the terms herein.
                    </p>
                </div>
            </div>
            {/* Section 3 */}
            <h2 className=" text-secondary text-lg mb-4">III. Eligibility to Use the Services</h2>

            <div className="space-y-4 pl-4 text-secondary">
                {/* 1. Age Requirement */}
                <div>
                    <p>1. Age Requirement</p>
                    <p className="leading-relaxed text-secondary">
                        By using the Services, you represent and warrant that you are at least
                        18 years of age (or the age of majority in your jurisdiction, if
                        higher), and that you possess the legal capacity to enter into binding
                        agreements under applicable law.
                    </p>
                </div>

                {/* 2. Compliance with Laws */}
                <div>
                    <p >2. Compliance with Laws</p>
                    <div className="space-y-2 leading-relaxed text-secondary">
                        <p>
                            2.1 You agree to use the Services in full compliance with all local,
                            national, and international laws and regulations. You further agree not
                            to use the Services in any manner that:
                        </p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li>
                                Violates the rights, intellectual property, or interests of BHAGVA or
                                any third party;
                            </li>
                            <li>
                                Is fraudulent, deceptive, harassing, defamatory, obscene, or otherwise
                                unlawful;
                            </li>
                            <li>
                                Interferes with or disrupts the operation, security, or integrity of
                                the BHAGVA Platform or its underlying systems.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Section 4 */}
            <h2 className="text-xl text-secondary mt-8 mb-2">IV. CHANGES TO THE TERMS</h2>
            <p className="text-secondary mb-4">
                BHAGVA reserves the right to update, modify, or amend these Terms at its sole discretion,
                without prior notice. It is your responsibility to review the Terms periodically. Continued use
                of the Services after any such changes will constitute your acceptance of the revised Terms.
            </p>

            {/* Section 5 */}
            <h2 className="text-xl text-secondary mt-8 mb-2">V. TRANSLATION OF THE TERMS</h2>
            <p className="text-secondary mb-4">
                For your convenience, BHAGVA may provide translations of these Terms into languages
                other than English. However, the English version shall be the governing version in case of
                any discrepancies or inconsistencies between translated versions and the original English text.
            </p>
            {/* section 7 */}
            <h2 className="text-xl text-secondary mt-8 mb-2">V. TRANSLATION OF THE TERMS</h2>
            <p className="text-secondary">
                For your convenience, BHAGVA may provide translations of these Terms into languages
                other than English. However, the English version shall be the governing version in case of
                any discrepancies or inconsistencies between translated versions and the original English text.
            </p>

            {/* Section 6 */}
            <h2 className="text-xl text-secondary mt-8 mb-2">VII. Contact Us</h2>
            <p className="text-secondary">
                If you have any questions regarding these Terms & Conditions, please
                contact us at{" "}
                <a href="mailto:support@example.com" className="text-orange-600 underline">
                    support@example.com
                </a>
                .
            </p>
        </div>
    );
};

export default TermsAndConditions;
