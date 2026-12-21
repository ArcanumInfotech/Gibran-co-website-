"use client";

import { corporateProfile } from "@/lib/data";

export function AboutValuesSection() {
  return (
    <section className="relative border-y border-[#ECE7DC] bg-[#F6F2E8]/60 py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 space-y-14">
        {/* Vision & Mission */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div className="rounded-3xl border border-[#ECE7DC] bg-[#FAF7F0] p-7 sm:p-9 space-y-3 shadow-sm">
            <span className="eyebrow !text-warmGold block">Our Vision</span>
            <p className="font-serif text-lg sm:text-xl font-normal leading-relaxed text-oliveDark">
              {corporateProfile.vision}
            </p>
          </div>
          <div className="rounded-3xl border border-[#ECE7DC] bg-[#FAF7F0] p-7 sm:p-9 space-y-3 shadow-sm">
            <span className="eyebrow !text-warmGold block">Our Mission</span>
            <p className="font-serif text-lg sm:text-xl font-normal leading-relaxed text-oliveDark">
              {corporateProfile.mission}
            </p>
          </div>
        </div>

        {/* 6 Core Values */}
        <div className="space-y-8">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-warmGold" />
              <span className="eyebrow !text-warmGold">Core Values</span>
              <span className="h-px w-8 bg-warmGold" />
            </div>
            <h3 className="font-serif text-2xl sm:text-4xl font-normal text-oliveDark">
              Our Values &amp; Hospitality
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {corporateProfile.values.map((val) => (
              <article
                key={val.title}
                className="rounded-2xl border border-[#ECE7DC] bg-[#FAF7F0] p-6 shadow-sm transition-all duration-300 hover:border-warmGold/50 hover:-translate-y-1"
              >
                <h4 className="font-serif text-xl font-semibold text-oliveDark">
                  {val.title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm font-light leading-relaxed text-oliveMuted">
                  {val.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Management & All-Day Dining Experience */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 pt-4">
          <div className="lg:col-span-5 rounded-3xl border border-[#ECE7DC] bg-[#182317] p-7 sm:p-9 text-[#FAF7F0] flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="eyebrow !text-warmGold block">Management</span>
              <h4 className="font-serif text-2xl font-normal text-white">
                {corporateProfile.management}
              </h4>
              <p className="text-xs sm:text-sm font-light leading-relaxed text-[#BCC6B8]">
                Gibran &amp; Co. is part of {corporateProfile.management}, under the management of{" "}
                <span className="font-medium text-white">{corporateProfile.managingDirector}</span>.
                The restaurant has been developed with a focus on authentic Lebanese cuisine,
                distinctive design, quality service and a clear understanding of contemporary dining.
              </p>
            </div>
            <p className="font-serif italic text-sm text-warmGold">
              Heritage reinterpreted, not reproduced.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {corporateProfile.diningExperience.map((exp) => (
              <div
                key={exp.title}
                className="rounded-2xl border border-[#ECE7DC] bg-[#FAF7F0] p-5 sm:p-6 space-y-2"
              >
                <h4 className="font-serif text-lg font-semibold text-oliveDark">
                  {exp.title}
                </h4>
                <p className="text-xs font-light leading-relaxed text-oliveMuted">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
