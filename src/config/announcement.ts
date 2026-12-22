type Announcement = {
	enabled: boolean;
	heading: string;
	message: string;
	link?: { label: string; href: string };
};

export const announcement: Announcement = {
	enabled: true,
	heading: "That's a wrap on 2026!",
	message: 'Thank you to everyone who helped make 2026 a great Tally Zine Fest. We look forward to seeing you in 2027!',
	// Left unset until the 2027 site exists, so the card never links to the page it sits on.
	link: undefined,
};
