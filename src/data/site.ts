/**
 * Site-wide settings. This is the file to edit for the most common updates:
 * opening/closing recruiting, changing links, or updating contact emails.
 */
export const site = {
  name: 'Sushi Squad',
  team: 'FRC Team 7461',
  location: 'Redmond, WA',
  description:
    'Sushi Squad (FRC Team 7461) is a student-led community FIRST Robotics Competition team based in Redmond, Washington.',

  recruiting: {
    /** Set to `true` when applications are open. Shows the "Join us" button everywhere. */
    open: false,
    /** Application form, used when `open` is true. */
    formUrl: 'https://forms.gle/YCLe6WxAX2Y9mdBk6',
    /** Shown on the home page while `open` is false. */
    closedMessage: 'Applications are currently closed and will reopen in June 2027.',
  },

  /** The subteams on our application form. Shown on the join page. */
  subteams: [
    { name: 'Mechanical', text: 'Making parts and putting the robot together' },
    { name: 'Programming', text: 'Robot code in Java, and our own team apps' },
    { name: 'Imagery', text: 'Branding, merch and social media' },
    { name: 'Outreach', text: 'Community events and talks' },
    { name: 'Electrical', text: 'Wiring, motors and pneumatics' },
    { name: 'Design', text: 'Working out the robot in CAD' },
    { name: 'Business', text: 'Budget, grants and sponsorships' },
    { name: 'Strategy', text: 'Scouting other teams and planning matches' },
  ],

  /** Answers on the join page to what students and parents ask first. Check the cost every summer. */
  joinFacts: [
    {
      question: 'What does it cost?',
      answer:
        'Dues were $750 for the 2025–26 season, with $100 off for every $1,000 a member helps raise. Financial aid is there for families who need it.',
    },
    {
      question: 'How much time is it?',
      answer:
        'Up to five meetings a week in season (January to April), about five hours a week in summer, and about three meetings a week in the fall.',
    },
    {
      question: 'Do I need experience?',
      answer:
        'New members learn the skills they need in summer training. The application asks about any experience you do have, so tell us, especially if you want to program.',
    },
    {
      question: 'Where do you meet?',
      answer: 'In the Redmond area. Email us and we can tell you where we are meeting now and when you could visit.',
    },
  ],

  /** What a year on the team looks like. From the mentor hub FAQ. */
  year: [
    {
      months: 'January to April',
      name: 'Season',
      text: 'The new game is revealed. We design and build our robot, then compete. Up to five meetings\u00a0a\u00a0week.',
    },
    {
      months: 'May to August',
      name: 'Training',
      text: 'New members learn the skills they need and new leaders settle in. About five hours a week.',
    },
    {
      months: 'August to December',
      name: 'Offseason',
      text: 'We build and practice together, and usually go to two offseason competitions. About three meetings\u00a0a\u00a0week.',
    },
  ],

  /**
   * Events shown on the calendar page. Past ones hide themselves, so just add new ones.
   * 2027 competitions are from The Blue Alliance: https://www.thebluealliance.com/team/7461/2027
   */
  events: [
    {
      start: '2027-01-09',
      end: '2027-01-09',
      name: 'Season kickoff',
      place: '',
      text: 'FIRST reveals the 2027 game, BIOCORE, and teams start building.',
      url: 'https://www.firstinspires.org/robotics/frc/kickoff',
      linkLabel: 'About kickoff',
      competition: false,
    },
    {
      start: '2027-03-12',
      end: '2027-03-14',
      name: 'Kentridge',
      place: 'Kent, WA',
      text: 'Our first event of the season, at Kentridge High School in Kent, WA.',
      url: 'https://www.thebluealliance.com/event/2027waken',
      linkLabel: 'Event details',
      competition: true,
    },
    {
      start: '2027-04-02',
      end: '2027-04-04',
      name: 'Bonney Lake',
      place: 'Bonney Lake, WA',
      text: 'Our second event of the season, at Bonney Lake High School in Bonney Lake, WA.',
      url: 'https://www.thebluealliance.com/event/2027wabon',
      linkLabel: 'Event details',
      competition: true,
    },
  ],

  email: {
    general: 'team@sushisquad.org',
    sponsorship: 'team7461@gmail.com',
    mentors: 'mentors@sushisquad.org',
  },

  links: {
    donate: 'https://www.paypal.com/donate?hosted_button_id=VTSBCU7UZFPLN',
    /** Linked only while `shopOpen` is true, below. */
    shop: 'https://shop.sushisquad.org/',
    youtube: 'https://www.youtube.com/@SushiSquad-nj7bz',
    designClasses: 'https://www.youtube.com/watch?v=j3cD9Nhn_5s',
    instagram: 'https://www.instagram.com/sushisquad7461/',
    github: 'https://github.com/SushiSquad7461',
    /** Linked only while `calendarUpToDate` is true, below. */
    calendar:
      'https://calendar.google.com/calendar/embed?src=c_dn187jjokiiprl9g7cvfu3m3ak%40group.calendar.google.com&ctz=America%2FLos_Angeles',
    mentorHub:
      'https://redmondrobotics.notion.site/Sushi-Squad-Mentor-Hub-59c08da626ac40dfa8a2efe0e1069781',
    parentHub:
      'https://redmondrobotics.notion.site/Sushi-Squad-Parent-Hub-efa4bc7beecc4716a1e3d29e85a0eb00',
  },
};

/** Set to `true` once the shop has products in it again. It was empty in December 2026. */
export const shopOpen = false;

/** Set to `true` once the team's Google Calendar is kept up again. Its last event was in November 2024. */
export const calendarUpToDate = false;

/** Main navigation. `href` values starting with `/#` jump to a home page section. */
export const nav = [
  { label: 'About', href: '/#about' },
  { label: 'Join', href: '/join' },
  { label: 'History', href: '/history' },
  { label: 'Calendar', href: '/calendar' },
  { label: 'Resources', href: '/resources' },
  { label: 'Sponsors', href: '/sponsors' },
  { label: 'Contact', href: '/#contact' },
];
