const contentful = require('contentful');

const fetchSlugsForSeoLinks = async () => {
	const client = contentful.createClient({
		accessToken: process.env.ACCESS_TOKEN,
		space: process.env.SPACE,
		environment: process.env.ENV,
	});

	try {
		const response = await client.getEntries({
			content_type: '',
		});
	} catch (error) {}
};

module.exports = fetchSlugsForSeoLinks;
