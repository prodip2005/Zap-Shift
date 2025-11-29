import React from 'react';
import { useForm } from 'react-hook-form';
import { useLoaderData } from 'react-router';


const SendPercel = () => {
    const { formState: { errors }, register, watch, handleSubmit } = useForm()
    const serviceCenter = useLoaderData();
    const regionsDuplicate = serviceCenter.map(c => c.region);
    const regions = [...new Set(regionsDuplicate)];

    // eslint-disable-next-line react-hooks/incompatible-library
    const senderRegion = watch('senderRegion')
    const receiverRegion=watch('receiverRegion')
    const districtsByRegion = region => {
        const regionDistricts = serviceCenter.filter(c => c.region === region);
        const districts = regionDistricts.map(d => d.district)
        return districts;
    }



    const handleSendPercel = data => {
        console.log(data);

        const sameDistrict=data.senderDistrict === data.receiverDistrict
        console.log(sameDistrict);
        
    }
    return (
        <div>
            <h2 className="text-5xl font-bold">Send A Parcel</h2>
            <form onSubmit={handleSubmit(handleSendPercel)} className='mt-12 p-4 text-black'>
                {/* Document */}
                <div>
                    <label className='label mr-4'>
                        <input type="radio" {...register('parcelType')} value="document" className="radio" defaultChecked />
                        Document
                    </label>

                    <label className='label'>
                        <input type="radio" {...register('parcelType')} value="non-document" className="radio" defaultChecked />
                        Non-Document
                    </label>
                </div>


                {/* Percel Information */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-12 my-8'>
                    <fieldset className="fieldset ">
                        <label className="label">Percel Name</label>
                        <input type="text" {...register('parcelName')} className="input w-full" placeholder="Parcel Name" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <label className="label">Percel Weight (kg)</label>
                        <input type="number" {...register('parcelWeight')} className="input w-full" placeholder="Parcel Weight" />
                    </fieldset>
                </div>


                {/* Two Column */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-12 my-8'>
                    {/* Sender info */}

                    <fieldset className="fieldset ">
                        <h4 className="text-2xl font-semibold">Sender Details</h4>
                        <label className="label">Sender Name</label>
                        <input type="text" {...register('senderName')} className="input w-full" placeholder="Sender Name" />

                        <label className="label">Sender Email</label>
                        <input type="text" {...register('senderEmail')} className="input w-full" placeholder="Sender Email" />


                      

                        {/* Sender Region */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Sender Regions</legend>
                            <select {...register('senderRegion')} defaultValue="Pick a Region" className="select">
                                <option disabled={true}>Pick a Region </option>

                                {
                                    regions.map((r, index) => <option key={index} value={r}>{r}</option>)
                                }
                            </select>
                        </fieldset>

                        {/* Sender Districts */}

                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Sender Districts</legend>
                            <select {...register('senderDistrict')} defaultValue="Pick a Region" className="select">
                                <option disabled={true}>Pick a Region </option>

                                {
                                    districtsByRegion(senderRegion).map((r, index) => <option key={index} value={r}>{r}</option>)
                                }
                            </select>
                        </fieldset>

                        {/* receiver address */}
                        <label className="label mt-4">Sender Address</label>
                        <input type="text" {...register('senderAddress')} className="input w-full" placeholder="Sender Address" />
                    </fieldset>


                    {/* receiver Info */}
                    <fieldset className="fieldset ">
                        <h4 className="text-2xl font-semibold">receiver Details</h4>

                        {/* receiver Name */}
                        <label className="label">receiver Name</label>
                        <input type="text" {...register('receiverName')} className="input w-full" placeholder="receiver Name" />

                        {/* receiver Email */}
                        <label className="label">receiver Email</label>
                        <input type="text" {...register('receiverEmail')} className="input w-full" placeholder="receiver Email" />

                        
                        {/* receiver Region */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">receiver Regions</legend>
                            <select {...register('receiverRegion')} defaultValue="Pick a Region" className="select">
                                <option value="" value="" disabled={true}>Pick a Region </option>

                                {
                                    regions.map((r, index) => <option key={index} value={r}>{r}</option>)
                                }
                            </select>
                        </fieldset>



                        {/* receiver District */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">receiver District</legend>
                            <select {...register('receiverDistrict')} defaultValue="Pick a District" className="select">
                                <option value="" disabled={true}>Pick a District </option>

                                {
                                    districtsByRegion(receiverRegion).map((r, index) => <option key={index} value={r}>{r}</option>)
                                }
                            </select>
                        </fieldset>

                        {/* receiver address */}
                        <label className="label mt-4">receiver Address</label>
                        <input type="text" {...register('receiverAddress')} className="input w-full" placeholder="receiver Address" />
                      
                    </fieldset>

                </div>
                <input type="submit" className='btn btn-primary text-black' value="Send Parcel" />
            </form>
        </div>
    );
};

export default SendPercel;