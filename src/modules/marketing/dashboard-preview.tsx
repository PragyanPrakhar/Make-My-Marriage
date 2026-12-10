export function DashboardPreview() {
  return (
    <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin mt-8">
      <div className="w-full rounded-xl bg-surface-container-lowest shadow-2xl overflow-hidden p-2 md:p-3">
        <div className="flex items-center justify-between px-space-md py-space-sm bg-surface-container-low rounded-t-lg">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-secondary-fixed-dim inline-block" />
            <span className="w-3 h-3 rounded-full bg-secondary-fixed-dim inline-block" />
            <span className="w-3 h-3 rounded-full bg-secondary-fixed-dim inline-block" />
            <span className="ml-space-md font-label-sm text-label-sm text-secondary font-mono">Rahul &amp; Priya’s workspace</span>
          </div>
          <div className="hidden sm:flex items-center gap-space-xs px-2.5 py-1 rounded-sm bg-surface-container-lowest text-secondary font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-[14px] text-primary" aria-hidden="true">lock</span>
            <span>Sample wedding</span>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row bg-surface rounded-b-lg overflow-hidden min-h-[640px]">
          <div className="w-full lg:w-64 bg-surface-container-low p-space-md flex flex-col justify-between shrink-0">
            <div>
              <div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-xs mb-space-md">
                <div className="flex items-center gap-space-sm">
                  <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-[14px] font-bold">RP</div>
                  <div className="min-w-0">
                    <h2 className="font-headline-sm text-headline-sm font-semibold truncate text-on-surface">Rahul &amp; Priya</h2>
                    <p className="font-body-sm text-[11px] text-secondary truncate">Dec 12–13, 2025 • Jaipur</p>
                  </div>
                </div>
                <div className="mt-space-sm px-space-sm py-1 rounded-md bg-secondary-container/70 flex items-center justify-between text-primary font-label-sm text-label-sm">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">event</span>
                    {" "}114 Days to Wedding
                  </span>
                  <span className="font-bold">Stage 3</span>
                </div>
              </div>
              <nav className="flex flex-col gap-1">
                <div className="flex items-center justify-between px-space-sm py-2 rounded-lg bg-surface-container-lowest font-label-md text-label-md text-primary font-semibold shadow-xs">
                  <span className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">dashboard</span>
                    {" "}Overview
                  </span>
                  <span className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <div className="flex items-center justify-between px-space-sm py-2 rounded-lg text-secondary hover:bg-surface-container font-label-md text-label-md transition-colors">
                  <span className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">celebration</span>
                    {" "}Events
                  </span>
                  <span className="px-1.5 py-0.5 rounded-sm text-[10px] font-bold bg-secondary-container text-primary">4</span>
                </div>
                <div className="flex items-center justify-between px-space-sm py-2 rounded-lg text-secondary hover:bg-surface-container font-label-md text-label-md transition-colors">
                  <span className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">group</span>
                    {" "}Guests &amp; RSVPs
                  </span>
                  <span className="font-label-sm text-label-sm text-secondary">142 Fams</span>
                </div>
                <div className="flex items-center justify-between px-space-sm py-2 rounded-lg text-secondary hover:bg-surface-container font-label-md text-label-md transition-colors">
                  <span className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">checklist</span>
                    {" "}Tasks
                  </span>
                  <span className="px-1.5 py-0.5 rounded-sm text-[10px] font-bold bg-surface-container-high text-on-surface">58</span>
                </div>
                <div className="flex items-center justify-between px-space-sm py-2 rounded-lg text-secondary hover:bg-surface-container font-label-md text-label-md transition-colors">
                  <span className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">receipt_long</span>
                    {" "}Expense Ledger
                  </span>
                </div>
                <div className="flex items-center justify-between px-space-sm py-2 rounded-lg text-secondary hover:bg-surface-container font-label-md text-label-md transition-colors">
                  <span className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">language</span>
                    {" "}Wedding Website
                  </span>
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">open_in_new</span>
                </div>
              </nav>
            </div>
            <div className="p-space-sm rounded-lg bg-surface-container-lowest mt-space-md text-secondary font-body-sm text-body-sm">
              <div className="flex justify-between items-center text-[11px] mb-1">
                <span>Family Sync Status</span>
                <span className="text-primary font-semibold">Active</span>
              </div>
              <div className="w-full bg-secondary-container h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full w-[88%]" />
              </div>
            </div>
          </div>
          <div className="flex-1 p-space-md md:p-space-lg flex flex-col gap-space-md overflow-x-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm pb-space-sm">
              <div>
                <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">Wedding Dashboard Preview</h3>
                <p className="font-body-sm text-body-sm text-secondary">A shared overview of the schedule, tasks, and expenses.</p>
              </div>
              <div className="flex items-center gap-space-sm flex-wrap">
                <div className="flex items-center -space-x-2">
                  <div title="Priya (Bride / Admin)" className="w-8 h-8 rounded-full bg-primary text-on-primary text-[11px] font-bold flex items-center justify-center ring-2 ring-surface-container-lowest">P</div>
                  <div title="Rahul (Groom / Admin)" className="w-8 h-8 rounded-full bg-primary-container text-on-primary text-[11px] font-bold flex items-center justify-center ring-2 ring-surface-container-lowest">R</div>
                  <div title="Sunita M. (Manager)" className="w-8 h-8 rounded-full bg-tertiary-container text-on-tertiary text-[11px] font-bold flex items-center justify-center ring-2 ring-surface-container-lowest">S</div>
                  <div title="Arjun K. (Manager)" className="w-8 h-8 rounded-full bg-secondary text-on-secondary text-[11px] font-bold flex items-center justify-center ring-2 ring-surface-container-lowest">A</div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-container-lowest text-primary font-label-sm text-label-sm font-semibold hover:bg-surface-container transition-colors shadow-xs">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">person_add</span>
                  <span>Share Workspace</span>
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md">
              <div className="lg:col-span-7 bg-surface-container-lowest p-space-md rounded-xl shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-space-sm">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">calendar_month</span>
                      <h4 className="font-headline-sm text-headline-sm font-semibold text-on-surface">Event Schedule Timeline</h4>
                    </div>
                    <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-sm bg-surface-container text-primary font-medium">4 Ceremonies</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-secondary mb-space-md">Chronological breakdown with designated venue points and guest capacities.</p>
                  <div className="space-y-space-sm">
                    <div className="p-3 rounded-lg bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-12 rounded-full bg-primary mt-0.5" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-label-md text-label-md font-semibold text-on-surface">Haldi Ceremony</span>
                            <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-secondary-container text-primary rounded-sm">Intimate</span>
                          </div>
                          <p className="font-body-sm text-[12px] text-secondary">Courtyard Lawn • 120 Guests</p>
                        </div>
                      </div>
                      <div className="text-left sm:text-right font-mono text-[12px] text-on-surface">
                        <div className="font-semibold">Dec 12 • 10:00 AM</div>
                        <span className="text-primary font-sans text-[11px] font-medium">Yellow Festive Attire</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-12 rounded-full bg-primary-container mt-0.5" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-label-md text-label-md font-semibold text-on-surface">Mehndi &amp; Sangeet</span>
                            <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-secondary-container text-primary rounded-sm">Musical Night</span>
                          </div>
                          <p className="font-body-sm text-[12px] text-secondary">Grand Ballroom • 280 Guests</p>
                        </div>
                      </div>
                      <div className="text-left sm:text-right font-mono text-[12px] text-on-surface">
                        <div className="font-semibold">Dec 12 • 06:30 PM</div>
                        <span className="text-primary font-sans text-[11px] font-medium">Indo-Western Glitz</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-12 rounded-full bg-primary mt-0.5" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-label-md text-label-md font-semibold text-on-surface">Wedding Muhurtham</span>
                            <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-primary-fixed-dim text-on-primary-fixed rounded-sm">Auspicious</span>
                          </div>
                          <p className="font-body-sm text-[12px] text-secondary">Temple Pavilion • 350 Guests</p>
                        </div>
                      </div>
                      <div className="text-left sm:text-right font-mono text-[12px] text-on-surface">
                        <div className="font-semibold">Dec 13 • 11:15 AM</div>
                        <span className="text-primary font-sans text-[11px] font-medium">Traditional Formal</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-12 rounded-full bg-secondary mt-0.5" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-label-md text-label-md font-semibold text-on-surface">Reception Gala</span>
                            <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-surface-container text-secondary rounded-sm">Grand Feast</span>
                          </div>
                          <p className="font-body-sm text-[12px] text-secondary">Royal Terrace • 450 Guests</p>
                        </div>
                      </div>
                      <div className="text-left sm:text-right font-mono text-[12px] text-on-surface">
                        <div className="font-semibold">Dec 13 • 07:00 PM</div>
                        <span className="text-primary font-sans text-[11px] font-medium">Black Tie &amp; Lehengas</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-space-sm pt-space-sm flex items-center justify-between text-[12px] text-secondary">
                  <span>Coordinated with 8 vendors</span>
                  <span className="text-primary font-semibold hover:underline flex items-center gap-0.5">
                    View Run of Show{" "}
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">arrow_forward</span>
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5 bg-surface-container-lowest p-space-md rounded-xl shadow-xs flex flex-col justify-between">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">Collaborative Dynamics</span>
                <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mt-1">The best celebrations are planned together.</h2>
                <p className="font-body-lg text-body-lg text-secondary mt-space-sm">Invite your family and planners to organize the wedding together.</p>
                <div className="mt-space-lg flex flex-col gap-space-sm">
                  <div className="flex items-center gap-space-sm p-3 rounded-lg bg-surface-container-lowest shadow-xs">
                    <div className="w-8 h-8 rounded-full bg-secondary-container text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">shield_person</span>
                    </div>
                    <div>
                      <span className="font-label-md text-label-md font-semibold text-on-surface">Admins</span>
                      <span className="text-secondary text-[12px] block">Plan the wedding and manage organizer membership.</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-sm p-3 rounded-lg bg-surface-container-lowest shadow-xs">
                    <div className="w-8 h-8 rounded-full bg-secondary-container text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">manage_accounts</span>
                    </div>
                    <div>
                      <span className="font-label-md text-label-md font-semibold text-on-surface">Managers</span>
                      <span className="text-secondary text-[12px] block">Plan events, manage tasks, and see shared expenses.</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 bg-surface-container-lowest p-space-md rounded-xl shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-space-sm">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">account_balance_wallet</span>
                      <h4 className="font-headline-sm text-headline-sm font-semibold text-on-surface">Expense Ledger Summary</h4>
                    </div>
                    <span className="font-mono font-bold text-[13px] text-on-surface">₹18,40,000 Total</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-secondary mb-space-md">See paid and unpaid expenses and who paid them.</p>
                  <div className="grid grid-cols-2 gap-3 mb-space-md">
                    <div className="p-3 rounded-lg bg-surface-container-low">
                      <span className="font-body-sm text-[11px] text-secondary uppercase font-semibold">Total Paid</span>
                      <div className="font-headline-sm text-headline-sm font-bold text-primary mt-1">₹12,80,000</div>
                      <span className="text-[11px] text-secondary">69.6% of total</span>
                    </div>
                    <div className="p-3 rounded-lg bg-surface-container-low">
                      <span className="font-body-sm text-[11px] text-secondary uppercase font-semibold">Total Unpaid</span>
                      <div className="font-headline-sm text-headline-sm font-bold text-tertiary mt-1">₹5,60,000</div>
                      <span className="text-[11px] text-secondary">30.4% of total</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-[12px]">
                    <div className="flex items-center justify-between p-2 rounded-sm bg-surface-container-lowest shadow-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        <div>
                          <span className="font-semibold text-on-surface">Royal Haveli Venue Advance</span>
                          <span className="text-secondary text-[11px] block">Paid by Rahul’s father</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-semibold text-on-surface">₹5,00,000</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded-sm bg-secondary-container text-primary block">Paid</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-sm bg-surface-container-lowest shadow-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-tertiary" />
                        <div>
                          <span className="font-semibold text-on-surface">Floral &amp; Stage Mandap Decor</span>
                          <span className="text-secondary text-[11px] block">Linked to the wedding ceremony</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-semibold text-tertiary">₹2,40,000</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded-sm bg-error-container text-on-error-container block">Unpaid</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-space-sm pt-space-sm flex items-center justify-between text-[12px] text-secondary">
                  <span>Categorized by Event &amp; Payer</span>
                  <span className="text-primary font-semibold hover:underline">Open Full Ledger →</span>
                </div>
              </div>
              <div className="lg:col-span-6 bg-surface-container-lowest p-space-md rounded-xl shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-space-sm">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">task_alt</span>
                      <h4 className="font-headline-sm text-headline-sm font-semibold text-on-surface">Shared Task Delegation</h4>
                    </div>
                    <span className="font-label-sm text-label-sm font-bold text-primary">42 of 58 Done (72%)</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-secondary mb-space-md">Assign tasks to organizers and track due dates and priorities.</p>
                  <div className="space-y-2 text-[12px]">
                    <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-primary text-[18px]" aria-hidden="true">check_circle</span>
                        <div>
                          <span className="line-through text-secondary font-medium">Finalize Sangeet Choreographer Playlist</span>
                          <div className="flex items-center gap-2 text-[11px] text-secondary">
                            <span>Assignee: Rahul</span>
                            <span>•</span>
                            <span>Completed Yesterday</span>
                          </div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-sm text-[10px] bg-secondary-container text-primary font-semibold">Done</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">radio_button_unchecked</span>
                        <div>
                          <span className="font-semibold text-on-surface">Airport Transport Schedule for Outstation Guests</span>
                          <div className="flex items-center gap-2 text-[11px] text-secondary">
                            <span>Assignee: Sunita M. (Manager)</span>
                            <span>•</span>
                            <span className="text-tertiary font-medium">Due in 2 days</span>
                          </div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-sm text-[10px] bg-tertiary-container/20 text-tertiary font-semibold">High Priority</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">radio_button_unchecked</span>
                        <div>
                          <span className="font-semibold text-on-surface">Safawala &amp; Turban Count for Baraat</span>
                          <div className="flex items-center gap-2 text-[11px] text-secondary">
                            <span>Assignee: Arjun K. (Manager)</span>
                            <span>•</span>
                            <span>Due Nov 28</span>
                          </div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-sm text-[10px] bg-surface-container text-secondary font-semibold">Normal</span>
                    </div>
                  </div>
                </div>
                <div className="mt-space-sm pt-space-sm flex items-center justify-between text-[12px] text-secondary">
                  <span>16 tasks pending family action</span>
                  <span className="text-primary font-semibold hover:underline">View All Tasks →</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
