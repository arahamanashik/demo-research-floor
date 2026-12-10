/* Research Floor — positions people can apply for (client User Guideline §4, "Guideline for Other Users").
   Shared by apply.html and auth.html. Letters follow the guideline list (a)–(k); (a) Donor, (e) Associate Institute
   and (f) Associate Organization join through donate.html and directory.html instead. */
window.RF_ROLES = {
  'council-member': { l: 'b', name: 'Member, Global Research Council', was: 'Board of Research',
    what: 'Senior scholars who guide Research Floor’s research direction, standards and publication decisions.',
    can: ['Review, investigate, publish or remove articles', 'Refer articles to anyone for review', 'Guide research programs and awards'] },
  'principal-research-fellow': { l: 'c', name: 'Principal Research Fellow', was: 'Research Associate',
    what: 'Lead researchers who run research programs and mentor fellows.',
    can: ['Review and investigate articles', 'Publish or remove articles, taking the liability', 'Lead research programs and mentor fellows'] },
  'research-fellow': { l: 'd', name: 'Research Fellow', was: 'Research Assistant',
    what: 'Active researchers who publish on the platform and take part in review.',
    can: ['Submit your own research', 'Review, investigate, publish or remove articles', 'Refer articles to anyone for review'] },
  'editors': { l: 'g', name: 'Editors', was: '',
    what: 'Subject editors who manage the review of articles in one or more of the 16 subjects.',
    can: ['Manage the review of articles in your subject', 'Assign and refer articles to reviewers', 'Publish or remove articles, taking the liability'] },
  'global-research-ambassador': { l: 'h', name: 'Global Research Ambassador', was: 'Ambassador',
    what: 'Representatives who grow the Research Floor network in their country or region.',
    can: ['Invite researchers, institutes and organizations', 'Host local events and seminars', 'Review, investigate, publish or remove articles'] },
  'senior-research-consultant': { l: 'i', name: 'Senior Research Consultant', was: 'Adviser',
    what: 'Experienced reviewers who assess research quality and methodology.',
    can: ['Assess research quality and methodology', 'Publish or remove articles, taking the liability', 'Lead consultancy projects'] },
  'research-executive-associate': { l: 'j', name: 'Research Executive Associate', was: 'Executive Volunteer',
    what: 'Members who review and investigate articles and coordinate submissions.',
    can: ['Review and investigate articles', 'Publish or remove articles, taking the liability', 'Refer articles to anyone for review'] },
  'associate-research-fellow': { l: 'k', name: 'Associate Research Fellow', was: 'Volunteer',
    what: 'Members, often early in their research career, who review and investigate articles.',
    can: ['Review and investigate articles', 'Refer articles to a Research Executive Associate or above to publish', 'Submit your own research'] }
};
