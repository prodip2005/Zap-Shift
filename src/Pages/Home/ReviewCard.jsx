import React from 'react';
import { FaQuoteRight } from 'react-icons/fa';


const ReviewCard = ({ rev }) => {
    const { userName, user_photoURL, review } = rev
    return (
        <div className="card bg-base-100 border border-base-200 rounded-2xl p-8 shadow-sm max-h-72 max-w-md">

            {/* Quote Icon */}
            <div className="text-primary mb-4">
                <FaQuoteRight className="text-3xl text-[#C3DFE2]" />
            </div>

            {/* Message */}
            <p className="text-base text-base-content/80 leading-relaxed">
                {review}
            </p>

            {/* Divider */}
            <div className="border-t border-dashed border-secondary my-6"></div>

            {/* Author */}
            <div className="flex items-center gap-4">
                {/* Avatar (using user's uploaded image) */}
                <img
                    src={user_photoURL}
                    alt="avatar"
                    className="w-12 h-12 rounded-full object-cover bg-primary"
                />

                <div>
                    <h3 className="text-lg font-semibold text-secondary">{userName}</h3>
                    <p className="text-sm text-base-content/60">Senior Product Designer</p>
                </div>
            </div>
        </div>
    );
};

export default ReviewCard;