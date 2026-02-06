"use client";

import { Comment } from "../../data/community";

interface CommentSectionProps {
    comments: Comment[];
    postId: string;
}

function CommentItem({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) {
    return (
        <div className={`${isReply ? 'ml-12 mt-4' : ''}`}>
            <div className="flex gap-4">
                {/* Avatar */}
                <div
                    className="w-10 h-10 shrink-0 rounded-full bg-cover bg-center border-2 border-border-dark"
                    style={{ backgroundImage: `url("${comment.author.avatar}")` }}
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white text-sm">
                            {comment.author.name}
                        </span>
                        {comment.author.badge && (
                            <span className="px-1.5 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase">
                                {comment.author.badge}
                            </span>
                        )}
                        <span className="text-xs text-gray-500">• {comment.timeAgo}</span>
                    </div>

                    <p className="text-gray-300 text-sm mb-3">
                        {comment.content}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center gap-4 text-gray-500 text-xs">
                        <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-sm">favorite</span>
                            <span>{comment.likes}</span>
                        </button>
                        <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-sm">reply</span>
                            Reply
                        </button>
                    </div>
                </div>
            </div>

            {/* Replies */}
            {comment.replies && comment.replies.length > 0 && (
                <div className="border-l-2 border-border-dark pl-4 mt-4">
                    {comment.replies.map((reply) => (
                        <CommentItem key={reply.id} comment={reply} isReply />
                    ))}
                </div>
            )}
        </div>
    );
}

export default function CommentSection({ comments, postId }: CommentSectionProps) {
    return (
        <div className="bg-card-dark rounded-xl border border-border-dark p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">chat</span>
                    Comments ({comments.length})
                </h3>
                <select className="bg-background-dark border border-border-dark text-gray-400 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-primary">
                    <option>Most Recent</option>
                    <option>Most Liked</option>
                    <option>Oldest</option>
                </select>
            </div>

            {/* Add Comment */}
            <div className="flex gap-4 mb-8 pb-6 border-b border-border-dark">
                <div className="w-10 h-10 shrink-0 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">person</span>
                </div>
                <div className="flex-1">
                    <textarea
                        placeholder="Write a comment..."
                        className="w-full bg-background-dark border border-border-dark rounded-lg p-3 text-white placeholder-gray-500 text-sm resize-none focus:outline-none focus:border-primary transition-colors"
                        rows={3}
                    />
                    <div className="flex justify-end mt-3">
                        <button className="px-4 py-2 bg-primary hover:bg-blue-600 text-white font-semibold text-sm rounded-lg transition-all">
                            Post Comment
                        </button>
                    </div>
                </div>
            </div>

            {/* Comments List */}
            {comments.length > 0 ? (
                <div className="space-y-6">
                    {comments.map((comment) => (
                        <CommentItem key={comment.id} comment={comment} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <span className="material-symbols-outlined text-5xl text-gray-600 mb-3">chat_bubble</span>
                    <p className="text-gray-400">No comments yet. Be the first to comment!</p>
                </div>
            )}
        </div>
    );
}
