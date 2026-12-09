export function Footer() {
  return (
    <footer className="bg-[#053B24] text-white border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/15">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold tracking-tight text-white">
              TYGN-I — Making Nigeria Greater
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#D8EFE2] max-w-sm">
              A Christian-based youth empowerment NGO equipping young Nigerians
              with practical skills, servant-hearted volunteering opportunities,
              and faith-anchored mentorship across all 36 states and the FCT.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#9FE0BE] mb-3">
              Programs
            </p>
            <ul className="space-y-2 text-sm text-[#D8EFE2]">
              <li>
                <a href="#mission" className="hover:text-white transition-colors">
                  Christian Mission
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition-colors">
                  Skill Empowerment
                </a>
              </li>
              <li>
                <a href="#volunteering" className="hover:text-white transition-colors">
                  Volunteering Tracks
                </a>
              </li>
              <li>
                <a href="#mentorship" className="hover:text-white transition-colors">
                  16-Week Mentorship
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-white transition-colors">
                  Chapters &amp; Impact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#9FE0BE] mb-3">
              National Coordination Hubs
            </p>
            <ul className="space-y-2 text-sm text-[#D8EFE2]">
              <li>Abuja: Plot 42 Aminu Kano Crescent, Wuse II, FCT</li>
              <li>Lagos: 18 Herbert Macaulay Way, Yaba, Lagos</li>
              <li>
                <a
                  href="#apply"
                  className="underline underline-offset-4 hover:text-white transition-colors"
                >
                  Apply or Contact Chapter Desk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B5DEC8]">
          <p>© {new Date().getFullYear()} TYGN-I Making Nigeria Greater. Registered Non-Profit Initiative.</p>
          <p>Green &amp; White Civic Youth Standard · All 36 States &amp; FCT</p>
        </div>
      </div>
    </footer>
  );
}
