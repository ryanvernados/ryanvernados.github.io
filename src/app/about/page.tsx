import Image from "next/image";
import { MapPin, GraduationCap } from "lucide-react";

import Tag from "@/components/ui/Tag";
import { interests } from "@/data/interests";

import PageContainer from "@/components/layout/PageContainer";
import { socials } from "@/data/socials";
import SocialLink from "@/components/ui/SocialLink";

export default function AboutPage() {
    return (
        <PageContainer title="About Me">
            <div className="max-w-4xl space-y-12">

                {/* Profile */}
                <section className="flex flex-col gap-8 sm:flex-row sm:items-center">

                    {/* Profile picture */}
                    <Image
                        src="/images/profile.jpg"
                        alt="Ryan Vernados"
                        width={160}
                        height={160}
                        className="h-40 w-40 rounded-lg border border-border object-cover"
                    />

                    {/* Profile information */}
                    <div className="space-y-3">
                        <h2 className="text-3xl font-semibold">
                            Ryan Vernados
                        </h2>

                        <div className="flex items-center gap-2 text-secondary">
                            <GraduationCap size={18} />

                            <span>
                                National University of Singapore
                            </span>
                        </div>

                        <div className="flex items-center gap-2 text-muted">
                            <MapPin size={18} />

                            <span>Singapore</span>
                        </div>
                    </div>

                </section>

                {/* Biography */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-primary">
                        ~/introduction
                    </h2>

                    <div className="space-y-4 leading-relaxed">
                        <p>
                            Hi, I&apos;m Ryan, an undergraduate at the
                            National University of Singapore.
                        </p>

                        <p>
                            I&apos;m interested in robotics, embedded
                            systems, computer vision, software engineering
                            and quantitative finance.
                        </p>
                    </div>
                </section>

                {/* Interests */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-primary">
                        ~/interests
                    </h2>

                    <div className="flex flex-wrap gap-3">
                        {interests.map((interest) => (
                            <Tag
                                key={interest}
                                label={interest}
                            />
                        ))}
                    </div>
                </section>


                {/* Social links */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-primary">
                        ~/connect
                    </h2>

                    <div className="flex flex-wrap gap-6">
                        {socials.map((social) => (
                            <SocialLink
                                key={social.label}
                                label={social.label}
                                href={social.href}
                                icon={social.icon}
                                external={social.external}
                            />
                        ))}
                    </div>
                </section>

            </div>
        </PageContainer>
    );
}