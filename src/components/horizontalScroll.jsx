import { useRef, useEffect } from 'react';
import { useBreedImages } from '../hooks/useQueryAPI';

const MyHorizontalScrollComponent = ({breed}) => {
    const scrollRef = useRef(null);
    useEffect(() => {
        const el = scrollRef.current;
        if (el) {
            const onWheel = (e) => {
                e.preventDefault(); 
                el.scrollLeft += e.deltaY;
            };
            el.addEventListener('wheel', onWheel);
            return () => el.removeEventListener('wheel', onWheel);
    }
    }, []);
    const { data:catData, isLoading, error, isFetching } = useBreedImages({breedId: breed})

    const items=['item 1', 'item 2', 'item 3', 'item 4', 'item 5', 'item 6','item 1', 'item 2', 'item 3', 'item 4', 'item 5', 'item 6','item 1', 'item 2', 'item 3', 'item 4', 'item 5', 'item 6' ]

    return (
    <div>
        <div
        ref={scrollRef}
        style={{
            overflowX: 'hidden',
            whiteSpace: 'nowrap',
            paddingBottom: '20px'
        }}
        >
            {catData?.map(info => (
                <div className='inline-block w-[200px] h-fit m-4'><img src={info.url} /></div>
            ))}
            {/* {catData?.map((info) => (
                <img
                  className="inline-block w-[200px] h-[100px] object-contain rounded-xl"
                  src={info.url}
                  alt={ info.alt || 'No image' }
                />
            ))} */}
        {/* Your horizontally laid out content here */}
        {/* <div style={{ display: 'inline-block', width: '200px', height: '100px', background: 'lightblue', margin: '10px' }}><img src='https://cdn2.thecatapi.com/images/bTo6m3PVg.jpg' /></div>
        <div style={{ display: 'inline-block', width: '200px', height: '100px', background: 'lightcoral', margin: '10px' }}><img src='https://cdn2.thecatapi.com/images/bTo6m3PVg.jpg' /></div>
        <div style={{ display: 'inline-block', width: '200px', height: '100px', background: 'lightgreen', margin: '10px' }}><img src='https://cdn2.thecatapi.com/images/bTo6m3PVg.jpg' /></div>
        <div style={{ display: 'inline-block', width: '200px', height: '100px', background: 'lightblue', margin: '10px' }}><img src='https://cdn2.thecatapi.com/images/bTo6m3PVg.jpg' /></div>
        <div style={{ display: 'inline-block', width: '200px', height: '100px', background: 'lightcoral', margin: '10px' }}><img src='https://cdn2.thecatapi.com/images/bTo6m3PVg.jpg' /></div>
        <div style={{ display: 'inline-block', width: '200px', height: '100px', background: 'lightgreen', margin: '10px' }}><img src='https://cdn2.thecatapi.com/images/bTo6m3PVg.jpg' /></div>
        <div style={{ display: 'inline-block', width: '200px', height: '100px', background: 'lightblue', margin: '10px' }}><img src='https://cdn2.thecatapi.com/images/bTo6m3PVg.jpg' /></div>
        <div style={{ display: 'inline-block', width: '200px', height: '100px', background: 'lightcoral', margin: '10px' }}><img src='https://cdn2.thecatapi.com/images/bTo6m3PVg.jpg' /></div>
        <div style={{ display: 'inline-block', width: '200px', height: '100px', background: 'lightgreen', margin: '10px' }}><img src='https://cdn2.thecatapi.com/images/bTo6m3PVg.jpg' /></div> */}
        {/* ... more items */}
        </div>
    </div>
    );
}

export default MyHorizontalScrollComponent;