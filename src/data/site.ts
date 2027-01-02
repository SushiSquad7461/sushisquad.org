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
    /** When applications open next. Shown on the home page while `open` is false. */
    reopens: 'June 2027',
  },

  /** Shown under "Pick a subteam" in the Join section. Each one needs a photo in src/pages/index.astro. */
  subteams: [
    { name: 'Mechanical', text: 'Make the parts and put the robot together.' },
    { name: 'Programming', text: 'Write the robot code and our own team apps.' },
  ],

  /** What a year on the team looks like. From the mentor hub FAQ. */
  year: [
    {
      months: 'January to April',
      name: 'Season',
      text: 'We design, build and compete. Up to five meetings\u00a0a\u00a0week.',
    },
    {
      months: 'May to August',
      name: 'Training',
      text: 'New members learn the skills. About five hours a\u00a0week.',
    },
    {
      months: 'August to December',
      name: 'Offseason',
      text: 'Practice, and usually two more competitions. About three meetings\u00a0a\u00a0week.',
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
      text: 'Our first district event of the season, at Kentridge High School in Kent, WA.',
      url: 'https://www.thebluealliance.com/event/2027waken',
      linkLabel: 'Event details',
      competition: true,
    },
    {
      start: '2027-04-02',
      end: '2027-04-04',
      name: 'Bonney Lake',
      place: 'Bonney Lake, WA',
      text: 'Our second district event, at Bonney Lake High School in Bonney Lake, WA.',
      url: 'https://www.thebluealliance.com/event/2027wabon',
      linkLabel: 'Event details',
      competition: true,
    },
  ],

  email: {
    general: 'team@sushisquad.org',
    sponsorship: 'team7461@gmail.com',
  },

  links: {
    donate: 'https://www.paypal.com/donate?hosted_button_id=VTSBCU7UZFPLN',
    shop: 'https://shop.sushisquad.org/',
    instagram: 'https://www.instagram.com/sushisquad7461/',
    github: 'https://github.com/SushiSquad7461',
    calendar:
      'https://calendar.google.com/calendar/embed?src=c_dn187jjokiiprl9g7cvfu3m3ak%40group.calendar.google.com&ctz=America%2FLos_Angeles',
    mentorHub:
      'https://redmondrobotics.notion.site/Sushi-Squad-Mentor-Hub-59c08da626ac40dfa8a2efe0e1069781',
    parentHub:
      'https://redmondrobotics.notion.site/Sushi-Squad-Parent-Hub-efa4bc7beecc4716a1e3d29e85a0eb00',
  },
};

/** Main navigation. `href` values starting with `/#` jump to a home page section. */
export const nav = [
  { label: 'About', href: '/#about' },
  { label: 'Join', href: '/#join' },
  { label: 'History', href: '/history' },
  { label: 'Calendar', href: '/calendar' },
  { label: 'Resources', href: '/resources' },
  { label: 'Scouting', href: '/scout' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Sponsors', href: '/#sponsors' },
];
