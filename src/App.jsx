import React, { useEffect, useMemo, useState } from 'react';
import { I18nProvider, useI18n } from './i18n.jsx';

const primaryPurple = '#6a00f4';
const neonYellow = '#e6ff00';

// Sync the selected theme to documentElement to drive CSS variables
function useTheme(theme) {
	useEffect(() => {
		document.documentElement.setAttribute('data-theme', theme);
	}, [theme]);
}

// Live score ticker that randomly updates match minutes and scores. In production, use server events.
function LiveBar() {
	const { t } = useI18n();
	const sportKeys = ['football', 'basketball', 'americanFootball'];
	const initial = useMemo(() => {
		return Array.from({ length: 7 }).map((_, i) => {
			const sport = sportKeys[Math.floor(Math.random() * sportKeys.length)];
			return {
				id: i + 1,
				sport,
				teamA: `Team ${String.fromCharCode(65 + Math.floor(Math.random() * 20))}`,
				teamB: `Team ${String.fromCharCode(65 + Math.floor(Math.random() * 20))}`,
				minute: Math.floor(Math.random() * 80) + 1,
				scoreA: Math.floor(Math.random() * 4),
				scoreB: Math.floor(Math.random() * 4),
				active: true,
			};
		});
	}, []);
	const [matches, setMatches] = useState(initial);

	useEffect(() => {
		const id = setInterval(() => {
			setMatches((prev) =>
				prev.map((m) => {
					if (!m.active) return m;
					const nextMinute = Math.min(m.minute + 1, 90);
					let { scoreA, scoreB } = m;
					if (Math.random() < 0.1) {
						if (Math.random() < 0.5) scoreA += 1; else scoreB += 1;
					}
					return { ...m, minute: nextMinute, scoreA, scoreB, active: nextMinute < 90 };
				})
			);
		}, 4000);
		return () => clearInterval(id);
	}, []);

	return (
		<div className="live-bar">
			{matches.map((m) => (
				<div key={m.id} className={`live-card ${m.active ? 'on' : 'off'}`}>
					<div className="live-badge">{t('live')}</div>
					<div className="live-sport">{t(m.sport)}</div>
					<div className="live-teams">
						<span className="team">{m.teamA}</span>
						<span className="score">{m.scoreA} - {m.scoreB}</span>
						<span className="team">{m.teamB}</span>
					</div>
					<div className="live-minute">{m.minute}'</div>
				</div>
			))}
		</div>
	);
}

function Header({ active, setActive, theme, setTheme }) {
	const { t, language, setLanguage } = useI18n();
	const menuItems = [
		{ key: 'home', label: t('home') },
		{ key: 'football', label: t('football') },
		{ key: 'basketball', label: t('basketball') },
		{ key: 'americanFootball', label: t('americanFootball') },
	];

	return (
		<header className="header">
			<div className="header-inner">
			<div className="header-top">
				<div className="logo">{t('logo')}</div>
				<div className="header-controls">
					<select value={language} onChange={(e) => setLanguage(e.target.value)}>
						<option value="tr">TR</option>
						<option value="en">EN</option>
					</select>
					<select value={theme} onChange={(e) => setTheme(e.target.value)}>
						<option value="light">{t('light')}</option>
						<option value="dark">{t('dark')}</option>
					</select>
					<button
						className="profile-btn"
						aria-label="Profile"
						onMouseDown={(e) => e.currentTarget.classList.add('pressed')}
						onMouseUp={(e) => e.currentTarget.classList.remove('pressed')}
						onMouseLeave={(e) => e.currentTarget.classList.remove('pressed')}
					>
						<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
							<path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
						</svg>
					</button>
				</div>
			</div>
			<LiveBar />
			<nav className="nav">
				{menuItems.map((item) => (
					<button
						key={item.key}
						className={`nav-btn ${active === item.key ? 'active' : ''}`}
						onMouseEnter={(e) => e.currentTarget.classList.add('hovered')}
						onMouseLeave={(e) => e.currentTarget.classList.remove('hovered')}
						onClick={() => setActive(item.key)}
					>
						<span className="nav-btn-inner">{item.label}</span>
					</button>
				))}
			</nav>
			</div>
		</header>
	);
}

// Headlines carousel with manual arrows and 10s auto-advance per slide.
function Carousel() {
	const slides = useMemo(() => Array.from({ length: 10 }).map((_, i) => `Haber ${i + 1}`), []);
	const [current, setCurrent] = useState(0);

	useEffect(() => {
		const id = setInterval(() => {
			setCurrent((c) => (c + 1) % slides.length);
		}, 10000);
		return () => clearInterval(id);
	}, [slides.length]);

	const goTo = (i) => setCurrent((i + slides.length) % slides.length);
	const next = () => goTo(current + 1);
	const prev = () => goTo(current - 1);

	return (
		<div className="carousel">
			<div className="carousel-viewport">
				<button aria-label="Prev" className="arrow left" onClick={prev}>‹</button>
				<div className="carousel-track" style={{ transform: `translateX(-${current * 100}%)` }}>
					{slides.map((text, i) => (
						<div key={`${text}-${i}`} className="slide">{text}</div>
					))}
				</div>
				<button aria-label="Next" className="arrow right" onClick={next}>›</button>
				<div className="carousel-dots">
					{slides.map((_, i) => (
						<button
							key={`dot-${i}`}
							className={`carousel-dot ${current === i ? 'active' : ''}`}
							aria-label={`Go to slide ${i + 1}`}
							onClick={() => goTo(i)}
						/>
					))}
				</div>
			</div>
		</div>
	);
}

function Standings() {
	const { t } = useI18n();
	const tabs = [
		{ key: 'football', label: t('football') },
		{ key: 'basketball', label: t('basketball') },
		{ key: 'american', label: t('americanFootball') },
	];
	const [activeTab, setActiveTab] = useState('football');

	const teams = useMemo(() => {
		return Array.from({ length: 20 }).map((_, idx) => ({
			name: `Team ${String.fromCharCode(65 + (idx % 26))}${idx >= 26 ? idx - 25 : ''}`,
			played: Math.floor(Math.random() * 38),
			win: Math.floor(Math.random() * 20),
			draw: Math.floor(Math.random() * 15),
			loss: Math.floor(Math.random() * 20),
			goalsFor: Math.floor(Math.random() * 80),
			goalsAgainst: Math.floor(Math.random() * 80),
			points: Math.floor(Math.random() * 90),
		}));
	}, [activeTab]);

	return (
		<section className="standings">
			<div className="standings-header">
				<h3>{t('standings')}</h3>
				<div className="tabs">
					{tabs.map((tab) => (
						<button
							key={tab.key}
							className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
							onClick={() => setActiveTab(tab.key)}
						>
							{tab.label}
						</button>
					))}
				</div>
			</div>
			<div className="table-wrapper">
				<table className="points-table">
					<thead>
						<tr>
							<th>{t('position')}</th>
							<th>{t('team')}</th>
							<th>{t('played')}</th>
							<th>{t('win')}</th>
							<th>{t('draw')}</th>
							<th>{t('loss')}</th>
							<th>{t('goalsFor')}</th>
							<th>{t('goalsAgainst')}</th>
							<th>{t('goalDiff')}</th>
							<th>{t('points')}</th>
						</tr>
					</thead>
					<tbody>
						{teams
							.sort((a, b) => b.points - a.points)
							.map((team, idx) => (
								<tr key={team.name}>
									<td>{idx + 1}</td>
									<td>{team.name}</td>
									<td>{team.played}</td>
									<td>{team.win}</td>
									<td>{team.draw}</td>
									<td>{team.loss}</td>
									<td>{team.goalsFor}</td>
									<td>{team.goalsAgainst}</td>
									<td>{team.goalsFor - team.goalsAgainst}</td>
									<td>{team.points}</td>
								</tr>)
							)}
						</tbody>
					</table>
				</div>
			</section>
	);
}

function NewsList() {
	const { t } = useI18n();
	const items = useMemo(
		() =>
			Array.from({ length: 10 }).map((_, i) => ({
				id: i + 1,
				title: `${t('latestHeadlines')} ${i + 1}`,
				summary:
					'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.',
			})),
		[t]
	);
	return (
		<section className="news-list">
			<h3>{t('news')}</h3>
			<ul>
				{items.map((n) => (
					<li key={n.id} className="news-item">
						<h4>{n.title}</h4>
						<p>{n.summary}</p>
					</li>
				))}
			</ul>
		</section>
	);
}

function Layout({ theme, setTheme }) {
	const [active, setActive] = useState('home');
	return (
		<div className="container">
			<Header active={active} setActive={setActive} theme={theme} setTheme={setTheme} />
			<main className="content">
				<div className="left">
					<Carousel />
					<NewsList />
				</div>
				<aside className="right">
					<Standings />
				</aside>
			</main>
			<footer className="footer">© 2025 Sports News</footer>
		</div>
	);
}

export default function App() {
	const [theme, setTheme] = useState('light');
	useTheme(theme);
	return (
		<I18nProvider>
			<Layout theme={theme} setTheme={setTheme} />
		</I18nProvider>
	);
} 