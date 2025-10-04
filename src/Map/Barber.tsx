import ChangePhoto from './BarberApp.tsx';
import { HomeButton } from '../HomeButton.tsx';
import { MapButton } from '../MapButton.tsx';

const Barber = () => {
	return (
<<<<<<< HEAD
		<main
			className='barber'
			style={{
				backgroundImage: `url(${barber_office})`,
				backgroundSize: 'cover',
				width: '100%',
				height: '100vh',
			}}
		>	
			<main className='Barber'>
			<div>
				<ChangePhoto />
			</div>
			</main>
			<Link to='/'>
				<img
					src={home}
					alt=''
					style={{ position: 'absolute', left: '.5rem', top: '48rem', width: '5rem' }}
				/>
			</Link>
			<Link to='/Map'>
				<img
					src={map_icon}
					alt=''
					style={{ position: 'absolute', left: '5.3rem', top: '48rem', width: '5rem' }}
				/>
			</Link>
=======
		<main className='barber'>
			<ChangePhoto />
			<HomeButton />
			<MapButton />
>>>>>>> 9f0fab1ca5e8591abafd4dfa972cd5dc59ad2496
		</main>
	);
};

export default Barber;
