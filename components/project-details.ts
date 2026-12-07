export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectDetail = {
  slug: string;
  kicker?: string;
  title: string;
  subtitle: string;
  objective: string;
  role: string;
  image: ProjectImage;
  imageCaption: string;
  specs: { label: string; value: string }[];
  sections: {
    title: string;
    description: string;
    points: string[];
    image?: ProjectImage;
    imageCaption?: string;
    video?: {
      src: string;
      width: number;
      height: number;
      caption: string;
      poster?: string;
    };
  }[];
  awards: { event: string; recognition: string }[];
  photos: {
    title: string;
    description: string;
    image?: ProjectImage;
    video?: { src: string; width: number; height: number; poster: string };
  }[];
};

const cadImage = (src: string, alt: string): ProjectImage => ({
  src,
  alt,
  width: 1208,
  height: 1290,
});

export const projectDetails: ProjectDetail[] = [
  {
    slug: 'agrobotics',
    kicker: 'Agriculture Robotics / 2026',
    title: 'agrobotics Robot',
    subtitle: 'Robotic arms and a field-ready mobile platform',
    objective:
      'Develop a semi-humanoid mobile robot that can reach between strawberry beds, manipulate fruit, and move reliably across uneven agricultural terrain.',
    role: 'As a Mechatronics Engineering Intern, I designed an in-house 7-DOF robotic arm and owned the mobile drive-system layout, compliant mounting mechanism, and complete drive-unit design. I also integrated the arm and teleoperation hardware for field-deployed data collection.',
    image: {
      src: '/agrobotics-field.webp',
      alt: 'AgRobotics humanoid robot operating in a strawberry field',
      width: 1781,
      height: 892,
    },
    imageCaption: 'AgRobotics robot harvesting strawberries in the field.',
    photos: [
      {
        title: 'Arms in the field',
        description:
          'Robotic arms and collection trays on the mobile platform in a strawberry field.',
        image: {
          src: '/agrobotics-arm-fleet.webp',
          alt: 'Custom robotic arms operating in a strawberry field',
          width: 1340,
          height: 735,
        },
      },
      {
        title: 'Tracked chassis',
        description:
          'Top view of the tracked chassis, showing the onboard electronics, wiring, and arm mounts.',
        image: {
          src: '/agrobotics-chassis-top.jpg',
          alt: 'Top view of the robot chassis and integrated electronics',
          width: 1600,
          height: 1200,
        },
      },
      {
        title: 'Build and integration',
        description:
          'Workshop assembly of the robot, with the arms and chassis supported on a workbench.',
        image: {
          src: '/agrobotics-build.jpg',
          alt: 'AgRobotics humanoid robot during workshop build',
          width: 1200,
          height: 1600,
        },
      },
      {
        title: 'Complete dual-arm assembly',
        description:
          'Complete dual-arm assembly mounted on the test frame, showing the arm links, actuators, and wiring.',
        image: {
          src: '/agrobotics-dual-arm-assembly.webp',
          alt: 'Complete AgRobotics dual-arm assembly mounted on a test frame',
          width: 2000,
          height: 1500,
        },
      },
      {
        title: 'Drive-unit interior',
        description:
          'Drive unit with its side cover removed, exposing the motor, gearbox, and internal wiring inside the aluminum housing.',
        image: {
          src: '/agrobotics-drive-unit-interior.webp',
          alt: 'Open AgRobotics drive unit showing the motor, gearbox, and internal wiring',
          width: 2000,
          height: 1500,
        },
      },
    ],
    specs: [
      { label: 'Arm configuration', value: '7-Degrees-of-freedom' },
      { label: 'Arm reach', value: '800 mm' },
      { label: 'Payload', value: '4 kg' },
      { label: 'Cost reduction', value: '31% per drive unit' },
      { label: 'Tipping angle', value: '10° to 25°' },
      { label: 'Fleet uptime', value: '90%' },
    ],
    sections: [
      {
        title: 'Robotic arm system',
        description:
          'The arm package balances reach, payload, weight, and manufacturability for repeated operation in a constrained furrow environment.',
        points: [
          'Designed and built an in-house 7-DOF arm with COTS BLDC harmonic actuators and CNC-machined 6061 aluminum.',
          'Extended reach from 650 mm to approximately 800 mm.',
          'Compared URDF models in MATLAB and demonstrated 63% higher average Yoshikawa manipulability within the required workspace than the previous OpenArm v1.',
          'Deployed the arm across six data-collection units and two prototype robots.',
          'Owned arm and chassis design for six teleoperation prototypes and selected Jetson Orin electronics.',
        ],
      },
      {
        title: 'Drive and mobile platform',
        description:
          'The mobile drive system had to support uneven crop-bed terrain, muddy operation, and long-duration field use.',
        points: [
          'Redesigned the drive units to consolidate parts and reduce material use while eliminating internal-rib alignment and welding.',
          'Reduced per-unit manufacturing cost by 31% and assembly time from 3 hours to 2 hours.',
          'Added two-axis articulation and spring-damper elements to the front and rear drive units.',
          'Added ballast to increase the field-tested chassis tipping angle from 10° to 25°.',
          'Sealed ingress points with O-rings and gaskets and tested the units in muddy fields.',
        ],
        image: {
          src: '/agrobotics-chassis-top.jpg',
          alt: 'Top view of the AgRobotics tracked chassis',
          width: 1600,
          height: 1200,
        },
        imageCaption:
          'Tracked chassis with integrated electronics, wiring, and arm mounts.',
      },
      {
        title: 'Teleoperation testing',
        description:
          'Testing the AgRobotics teleoperation setup using a GELLO rig.',
        points: [],
        video: {
          src: '/gello-rig-teleop.mp4',
          width: 540,
          height: 960,
          caption: 'GELLO rig teleoperation testing for the AgRobotics robot.',
          poster: '/gello-rig-teleop-poster.webp',
        },
      },
      {
        title: 'Build, test, and field iteration',
        description:
          'The project moved between CAD, fabrication, bench testing, subsystem integration, and live strawberry-field operation.',
        points: [
          'Built and tested CAN and RS-485 harnesses for the Orin teleoperation prototypes.',
          'Supported approximately 1,200 collected episodes per robot per day.',
          'Maintained 90% fleet uptime across one month of 16-hour-per-day, seven-day-per-week operation.',
          'Selected and began integrating a waterproof Jetson Thor platform to consolidate CAN, Wi-Fi 7, and GNSS hardware.',
        ],
      },
    ],
    awards: [],
  },
  {
    slug: 'high-stakes',
    title: 'High Stakes Robot',
    subtitle: 'Integrated ring scoring and ladder climbing',
    objective:
      'Design a 15-inch robot that reaches mobile goals quickly, scores rings efficiently, and can climb a four-foot, three-rung ladder in under ten seconds.',
    role: 'I led the lift and intake subsystems from design through build and testing. Combining a two-degree-of-freedom arm with a linear-slide elevator allowed the same mechanism to score rings and climb the ladder.',
    image: cadImage('/cad-1.png', 'High Stakes full robot CAD assembly'),
    imageCaption: 'High Stakes full robot CAD assembly.',
    photos: [
      {
        title: 'Built robot',
        description:
          'The assembled High Stakes robot on the practice field, showing the lift, scoring arm, and conveyor.',
        image: {
          src: '/high-stakes-built.webp',
          alt: 'Assembled High Stakes robot on the practice field',
          width: 1500,
          height: 2000,
        },
      },
      {
        title: 'Ladder climb',
        description:
          'High Stakes robot hanging from the ladder during climb testing.',
        image: {
          src: '/high-stakes-ladder-climb.webp',
          alt: 'High Stakes robot hanging from a ladder rung during climb testing',
          width: 1500,
          height: 2000,
        },
      },
      {
        title: 'Workshop assembly',
        description:
          'View of the lift, scoring arm, and compact chassis during assembly.',
        image: {
          src: '/high-stakes-workshop-assembly.webp',
          alt: 'High Stakes lift, scoring arm, and chassis on the workshop bench',
          width: 2000,
          height: 1500,
        },
      },
    ],
    specs: [
      { label: 'Starting size', value: '15-inch robot' },
      { label: 'Chassis footprint', value: '11 × 12.5 inches' },
      { label: 'Drivetrain', value: '110 W · 600 rpm · 3-inch wheels' },
      { label: 'Climb target', value: '4-foot ladder in under 10 seconds' },
    ],
    sections: [
      {
        title: 'Lift and scoring arm',
        description:
          'A three-stage linear-slide stack carries a two-degree-of-freedom arm. The lift provides the reach for both scoring and climbing while fitting inside a compact starting profile.',
        points: [
          'A power take-off from the drivetrain supplies the lift with the power needed to climb the ladder.',
          'Pneumatic actuation enables quick wall-stake scoring under heavy defense.',
          'A maximum extension of 16 inches provides the range needed to climb and score.',
          'Two 5.5 W motors, geared down to 100 rpm, power the arm and extend its scoring range.',
        ],
        image: cadImage(
          '/cad-1-view-2.png',
          'High Stakes lift and scoring arm CAD',
        ),
      },
      {
        title: 'Intake and conveyor',
        description:
          'An extending roller intake deploys at the start of a match and feeds rings into a hooked conveyor, preserving a small starting profile without sacrificing scoring speed.',
        points: [
          'A one-inch polycarbonate roller wrapped in silicone rubber runs at 1,000 rpm.',
          'A 3D-printed stub-axle hub integrates the roller with its pulley.',
          'TPU conveyor hooks provide compliance to reduce jams and improve ring transfer.',
          'The conveyor runs at 600 rpm for fast scoring.',
        ],
        image: cadImage(
          '/cad-1-view-4.png',
          'High Stakes roller intake and conveyor CAD',
        ),
      },
      {
        title: 'Compact chassis',
        description:
          'The four-wheel differential drive prioritizes launch acceleration and a quick approach to the mobile goal. Tight packaging leaves room for the lift and intake.',
        points: [
          'Sheet-metal sideplates maximize internal volume while maintaining structural integrity.',
          'A 3D-printed internal structure and motor mounts are reinforced with aluminum channel.',
          'The battery and robot controller sit low and toward the rear to lower the center of mass and free intake space.',
        ],
        image: cadImage('/cad-1-view-3.png', 'High Stakes compact chassis CAD'),
      },
    ],
    awards: [
      { event: '2025 VEXU Worlds', recognition: 'Amaze Award' },
      {
        event: 'Purdue SIGBots Slam and Jam',
        recognition: 'Tournament Finalists',
      },
      {
        event: 'Illini Cornfield Clash',
        recognition:
          'Excellence Award · Tournament Champions · Robot Skills Champion',
      },
      {
        event: 'NUKEtown',
        recognition: 'Excellence Award · Robot Skills Champion',
      },
      { event: 'RiverBots', recognition: 'Tournament Finalists' },
    ],
  },
  {
    slug: 'push-back',
    title: 'Push Back Slingshot',
    subtitle: 'Burst scoring in a mobile, low-profile robot',
    objective:
      'Design a 15-inch robot that scores balls in quick bursts and can drive beneath goals, keeping it mobile through tight areas of the field.',
    role: 'I owned the complete design, build, and test cycle for the robot, including the slingshot, intake, chassis, and matchloading mechanisms.',
    image: cadImage(
      '/cad-3-view-3.png',
      'Push Back full slingshot robot CAD assembly',
    ),
    imageCaption: 'Push Back full slingshot robot CAD assembly.',
    photos: [
      {
        title: 'Built robot',
        description:
          'The assembled Push Back robot on the practice field, showing the slingshot, intake, and chassis.',
        image: {
          src: '/push-back-built.webp',
          alt: 'Assembled Push Back robot beside a goal on the practice field',
          width: 2000,
          height: 1500,
        },
      },
      {
        title: 'Slingshot in action',
        description:
          'Slow-motion slingshot scoring test on the practice field.',
        video: {
          src: '/push-back-slingshot-slow-motion.mp4',
          width: 1920,
          height: 1080,
          poster: '/push-back-slingshot-poster.webp',
        },
      },
      {
        title: 'Slingshot close-up',
        description:
          'Close-up of the slingshot hood and blue hooks at the goal.',
        image: {
          src: '/push-back-slingshot-detail.webp',
          alt: 'Push Back slingshot hood and blue hooks beside the goal',
          width: 1500,
          height: 2000,
        },
      },
    ],
    specs: [
      { label: 'Starting size', value: '15-inch robot' },
      { label: 'Chassis footprint', value: '15 × 12.5 inches' },
      { label: 'Drivetrain', value: '110 W · 600 rpm · 2.75-inch wheels' },
      { label: 'Slingshot drive', value: 'Two 11 W motors · 200 rpm' },
    ],
    sections: [
      {
        title: 'Linkage-driven slingshot',
        description:
          'A motor-driven linkage accelerates a basket along dual linear rails. The linkage geometry is designed to keep balls tightly grouped during scoring.',
        points: [
          'Dual linear rails constrain the basket for repeatable motion and low friction.',
          'A pneumatic four-bar hood retains balls during loading and stays parallel to the goal in both scoring positions.',
          'Sheet-metal structure provides strength, Delrin contact surfaces reduce friction, and 3D prints provide mechanism mounting points.',
          'A roller indexer powered by an 11 W motor at 600 rpm controls loading. A pneumatic color-sort door rejects opposing balls.',
          'Pneumatics select between two scoring positions and deploy a wing for descoring balls.',
        ],
        image: cadImage(
          '/cad-3-view-1.png',
          'Push Back linkage-driven slingshot assembly CAD',
        ),
      },
      {
        title: 'Floating intake',
        description:
          'A two-bar floating intake combines flexible wheels and linkage compliance to collect balls efficiently and feed them into the indexer.',
        points: [
          'Quarter-inch 20A flex wheels provide compliance at the ball contact point.',
          'The intake runs at 1,000 rpm and uses a roller-driven structure to feed balls quickly.',
          'Pneumatic actuation moves the intake to enable parking.',
        ],
        image: cadImage(
          '/cad-3-view-4.png',
          'Push Back floating roller intake CAD',
        ),
      },
      {
        title: 'Barrier-ready chassis',
        description:
          'Raised center wheels and front sleds help the robot cross field barriers. A narrow 12.5-inch frame makes it easier to navigate crowded areas.',
        points: [
          'An aluminum-channel frame and sheet-metal baseplate balance low weight and rigidity.',
          'Custom 3D-printed internal motor mounts keep the drivetrain tightly packaged.',
          'The battery and robot controller sit low to reduce the center of mass.',
        ],
        image: cadImage(
          '/cad-3-view-5.png',
          'Push Back chassis and drivetrain CAD',
        ),
      },
      {
        title: 'Matchload bar',
        description:
          'A piston-driven bar feeds matchloaded balls directly into the intake, connecting the field loading station to the scoring system.',
        points: [],
        image: cadImage(
          '/cad-3-view-2.png',
          'Push Back pneumatic matchload bar CAD',
        ),
      },
    ],
    awards: [
      {
        event: '2026 VEXU Worlds',
        recognition: 'Excellence Award · Division Finalists',
      },
      {
        event: 'Illini Cornfield Clash 2',
        recognition: 'Tournament Champions · Design Award',
      },
      {
        event: 'Illini Cornfield Clash 1',
        recognition:
          'Excellence Award · Tournament Champions · Robot Skills Champions',
      },
    ],
  },
  {
    slug: 'over-under',
    title: 'Over Under Robot',
    subtitle: 'Fast matchloading and high-traction group scoring',
    objective:
      'Design a 15-inch robot that collects triballs from the matchloading zone quickly, sends them across the field, and scores large groups by pushing them into the goal.',
    role: 'I led the design and build of the robot, including the intake, flywheel, pneumatic wings, and chassis. The design prioritized rapid matchloading and the pushing power needed to score many triballs at once.',
    image: {
      src: '/cad-4.png',
      alt: 'Over Under full competition robot CAD assembly',
      width: 1968,
      height: 1248,
    },
    imageCaption: 'Over Under full robot CAD assembly.',
    photos: [
      {
        title: 'Built robot',
        description:
          'Side view of the assembled Over Under robot, showing the intake linkage and low-profile chassis.',
        image: {
          src: '/over-under-built.webp',
          alt: 'Side view of the Over Under robot with its intake linkage and chassis',
          width: 2000,
          height: 1080,
        },
      },
    ],
    specs: [
      { label: 'Starting size', value: '15-inch robot' },
      { label: 'Chassis footprint', value: '13 × 12 inches' },
      { label: 'Drivetrain', value: '88 W · 600 rpm · 2.75-inch wheels' },
      { label: 'Flywheel', value: '3 inches · 3,600 rpm · two 11 W motors' },
    ],
    sections: [
      {
        title: 'Matchloading intake',
        description:
          'A four-bar linkage provides the extension needed to collect triballs from the matchloading zone. The roller intake also collects triballs from the field.',
        points: [
          'The linkage reaches beyond the compact chassis to collect matchloads.',
          'The powered roller transfers triballs into the robot for delivery to the flywheel.',
        ],
      },
      {
        title: 'Continuous flywheel',
        description:
          'A three-inch flywheel running at 3,600 rpm launches triballs toward the goal on the opposite side of the field.',
        points: [
          'Two 11 W motors provide the power for continuous shooting.',
          'Screws and nuts serve as counterweights to add inertia and balance the flywheel.',
        ],
      },
      {
        title: 'Independent pneumatic wings',
        description:
          'Two vertically pivoting wings expand the robot’s pushing surface to move large groups of triballs into the goal.',
        points: [
          'Each wing has independent pneumatic control for maneuvering through tight spaces.',
          'Rigid wing structures withstand the loads of pushing groups of triballs.',
        ],
      },
      {
        title: 'Six-wheel drop-center chassis',
        description:
          'The 13 × 12-inch chassis combines maneuverability with the traction needed for group scoring. Sleds help it cross the three-inch central barrier.',
        points: [
          'A six-wheel drop-center layout provides pushing power.',
          'Sheet-metal sideplates keep the robot narrow while providing structure.',
          'A sheet-metal baseplate supplies chassis rigidity.',
          'An 88 W, 600 rpm drivetrain with 2.75-inch wheels is tuned for maneuverability.',
        ],
      },
    ],
    awards: [
      {
        event: '2024 VEXU Worlds',
        recognition: 'World Champions · Division Champions · Design Award',
      },
      {
        event: 'Illini Cornfield Clash',
        recognition:
          'Excellence Award · Tournament Champions · Robot Skills Champions',
      },
      {
        event: 'MCCC',
        recognition: 'Excellence Award · Robot Skills Champions',
      },
      { event: 'NUKETown', recognition: 'Design Award' },
    ],
  },
];

export const findProjectDetail = (slug: string) =>
  projectDetails.find((project) => project.slug === slug);
