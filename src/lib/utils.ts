const monthFormatter = new Intl.DateTimeFormat('es-ES', {
	month: 'long',
	timeZone: 'UTC'
});

export function formatDate(date: string): string {
	const parsedDate = new Date(date);
	const month = monthFormatter.format(parsedDate);
	const capitalizedMonth = month.charAt(0).toUpperCase() + month.slice(1);

	return `${capitalizedMonth} ${parsedDate.getUTCFullYear()}`;
}
