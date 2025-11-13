 // Application State
       const state = {
            currentUser: null,
            users: [
                {
                    id: 1,
                    firstName: "Eneku",
                    lastName: "Elisher",
                    username: "ellykelly",
                    email: "enekuelisher@gmail.com",
                    phone: "+256 786808341",
                    avatar: "",
                    location: "Muni site",
                    bio: "Year one student.",
                    budget: "Ugx100,000-200,000",
                    sleep: "Moderate (11pm-7am)",
                    cleanliness: "Moderately tidy",
                    noise: "Quiet preferred",
                    guests: "Occasional visitors okay"
                },
                {
                    id: 2,
                    firstName: "Edwin",
                    lastName: "Alemiga",
                    username: "edwin",
                    email: "alemigaedwin@gmail",
                    phone: "+256 789 852 350",
                    avatar: "",
                    location: "Near University",
                    bio: "Working professional who enjoys cooking and hosting small gatherings.",
                    budget: "Ugx300,000-400,000",
                    sleep: "Early (9pm-5am)",
                    cleanliness: "Very tidy",
                    noise: "Can tolerate some noise",
                    guests: "Guests are welcome"
                },
                {
                    id: 3,
                    firstName: "Walter",
                    lastName: "Drileba",
                    username: "walter",
                    email: "drilebawalter@gmail.com",
                    phone: "+256 791 286 335",
                    avatar: "",
                    location: "Onzivu",
                    bio: "Artist looking for a creative space and like-minded roommates.",
                    budget: "Ugx400,000-500,000",
                    sleep: "Late (1am-9am)",
                    cleanliness: "Relaxed about cleaning",
                    noise: "Noise is fine",
                    guests: "Prefer minimal visitors"
                }
            ],
            posts: [
                {
                    id: 1,
                    userId: 1,
                    title: "Spacious apartment near campus",
                    description: "Looking for a roommate to share a 2-bedroom apartment just 10 minutes from campus. The place is fully furnished and has a great view of the city.",
                    images: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"],
                    location: "Muni site",
                    budget: "Ugx100,000-200,000/month",
                    sleep: "Moderate (11pm-7am)",
                    cleanliness: "Moderately tidy",
                    noise: "Quiet preferred",
                    guests: "Occasional visitors okay",
                    likes: 12,
                    comments: [
                        {
                            id: 1,
                            userId: 2,
                            text: "This looks perfect! When can I come see it?",
                            timestamp: new Date(Date.now() - 86400000),
                            likes: 2,
                            replies: [
                                {
                                    id: 101,
                                    userId: 1,
                                    text: "How about this weekend?",
                                    timestamp: new Date(Date.now() - 43200000),
                                    likes: 1
                                }
                            ]
                        },
                        {
                            id: 2,
                            userId: 3,
                            text: "Is there parking available?",
                            timestamp: new Date(Date.now() - 172800000),
                            likes: 0,
                            replies: []
                        }
                    ],
                    saves: 5,
                    compatibility: 85,
                    createdAt: new Date(Date.now() - 2592000000),
                    userLiked: false,
                    userSaved: false,
                    views: 42
                },
                {
                    id: 2,
                    userId: 2,
                    title: "Cozy house with garden",
                    description: "Beautiful house with a garden in a quiet neighborhood. Looking for one roommate to share the space. Perfect for someone who enjoys nature.",
                    images: ["https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"],
                    location: "Near University",
                    budget: "Ugx300,000-400,000/month",
                    sleep: "Early (9pm-5am)",
                    cleanliness: "Very tidy",
                    noise: "Can tolerate some noise",
                    guests: "Guests are welcome",
                    likes: 8,
                    comments: [
                        {
                            id: 3,
                            userId: 1,
                            text: "The garden looks amazing!",
                            timestamp: new Date(Date.now() - 345600000),
                            likes: 3,
                            replies: []
                        }
                    ],
                    saves: 3,
                    compatibility: 72,
                    createdAt: new Date(Date.now() - 1728000000),
                    userLiked: false,
                    userSaved: false,
                    views: 28
                },
                {
                    id: 3,
                    userId: 3,
                    title: "Artist loft in creative district",
                    description: "Large open space with great natural light. Looking for a creative roommate to share this inspiring environment.",
                    images: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"],
                    location: "Onzivu",
                    budget: "Ugx400,000-500,000/month",
                    sleep: "Late (1am-9am)",
                    cleanliness: "Relaxed about cleaning",
                    noise: "Noise is fine",
                    guests: "Prefer minimal visitors",
                    likes: 15,
                    comments: [],
                    saves: 7,
                    compatibility: 65,
                    createdAt: new Date(Date.now() - 864000000),
                    userLiked: false,
                    userSaved: false,
                    views: 35
                }
            ],
            userPosts: [],
            conversations: [
                {
                    id: 1,
                    userId: 2,
                    user: {
                        id: 2,
                        name: "Jamie Smith",
                        avatar: "",
                        online: true
                    },
                    messages: [
                        {
                            id: 1,
                            senderId: 2,
                            text: "Hi there! I saw your post and I'm interested in the apartment.",
                            timestamp: new Date(Date.now() - 86400000)
                        },
                        {
                            id: 2,
                            senderId: 1,
                            text: "Great! When would you like to see it?",
                            timestamp: new Date(Date.now() - 43200000)
                        },
                        {
                            id: 3,
                            senderId: 2,
                            text: "How about this Saturday afternoon?",
                            timestamp: new Date(Date.now() - 21600000)
                        }
                    ],
                    lastActivity: new Date(Date.now() - 21600000),
                    unread: 0
                },
                {
                    id: 2,
                    userId: 3,
                    user: {
                        id: 3,
                        name: "Taylor Brown",
                        avatar: "",
                        online: false
                    },
                    messages: [
                        {
                            id: 4,
                            senderId: 3,
                            text: "Hello! I have a question about your post.",
                            timestamp: new Date(Date.now() - 172800000)
                        },
                        {
                            id: 5,
                            senderId: 1,
                            text: "Sure, what would you like to know?",
                            timestamp: new Date(Date.now() - 86400000)
                        }
                    ],
                    lastActivity: new Date(Date.now() - 86400000),
                    unread: 1
                }
            ],
            notifications: [
                {
                    id: 1,
                    type: "like",
                    message: "Jamie liked your post",
                    timestamp: new Date(Date.now() - 3600000),
                    read: false,
                    postId: 1
                },
                {
                    id: 2,
                    type: "comment",
                    message: "Taylor commented on your post",
                    timestamp: new Date(Date.now() - 7200000),
                    read: false,
                    postId: 1
                },
                {
                    id: 3,
                    type: "message",
                    message: "New message from Jamie",
                    timestamp: new Date(Date.now() - 10800000),
                    read: true
                }
            ],
            savedPosts: [],
            blockedUsers: [],
            currentConversation: null,
            activeFilter: "all",
            searchQuery: "",
            uploadedImages: []
        };

        // DOM Elements
        const elements = {
            // Auth Pages
            authPages: document.getElementById('auth-pages'),
            loginPage: document.getElementById('login-page'),
            registerPage: document.getElementById('register-page'),
            loginForm: document.getElementById('login-form'),
            registerForm: document.getElementById('register-form'),
            goToRegister: document.getElementById('go-to-register'),
            goToLogin: document.getElementById('go-to-login'),
            
            // Main App
            mainApp: document.getElementById('main-app'),
            
            // Pages
            pages: document.querySelectorAll('.page'),
            
            // Navigation
            navLinks: document.querySelectorAll('.nav-link'),
            messageCounter: document.getElementById('message-counter'),
            notificationCounter: document.getElementById('notification-counter'),
            mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
            mobileMenu: document.getElementById('mobile-menu'),
            mobileMessageCounter: document.getElementById('mobile-message-counter'),
            mobileNotificationCounter: document.getElementById('mobile-notification-counter'),
            
            // Home Page
            postGrid: document.getElementById('post-grid'),
            searchInput: document.getElementById('search-input'),
            searchBtn: document.getElementById('search-btn'),
            filterItems: document.querySelectorAll('.filter-item'),
            newPostBtn: document.getElementById('new-post-btn'),
            savedProfilesBtn: document.getElementById('saved-profiles-btn'),
            quickFilterBtn: document.getElementById('quick-filter-btn'),
            
            // Matches Page
            topMatchesGrid: document.getElementById('top-matches-grid'),
            viewedPostsGrid: document.getElementById('viewed-posts-grid'),
            
            // Posts Page
            userPostsList: document.getElementById('user-posts-list'),
            createPostBtn: document.getElementById('create-post-btn'),
            
            // Messages Page
            conversationsList: document.getElementById('conversations-list'),
            chatContainer: document.getElementById('chat-container'),
            chatHeader: document.getElementById('chat-header'),
            chatAvatar: document.getElementById('chat-avatar'),
            chatName: document.getElementById('chat-name'),
            chatStatus: document.getElementById('chat-status'),
            chatMessages: document.getElementById('chat-messages'),
            messageInput: document.getElementById('message-input'),
            sendMessageBtn: document.getElementById('send-message-btn'),
            newChatBtn: document.getElementById('new-chat-btn'),
            
            // Notifications Page
            notificationList: document.getElementById('notification-list'),
            markAllReadBtn: document.getElementById('mark-all-read-btn'),
            
            // Saved Profiles Page
            savedProfilesContent: document.getElementById('saved-profiles-content'),
            
            // Settings Page
            settingsTabs: document.querySelectorAll('.settings-tab'),
            settingsSections: document.querySelectorAll('.settings-section'),
            profileImagePreview: document.getElementById('profile-image-preview'),
            profileImageInput: document.getElementById('profile-image-input'),
            changePhotoBtn: document.getElementById('change-photo-btn'),
            fullName: document.getElementById('full-name'),
            username: document.getElementById('username'),
            phone: document.getElementById('phone'),
            location: document.getElementById('location'),
            bio: document.getElementById('bio'),
            budget: document.getElementById('budget'),
            sleep: document.getElementById('sleep'),
            cleanliness: document.getElementById('cleanliness'),
            noise: document.getElementById('noise'),
            guests: document.getElementById('guests'),
            cancelProfile: document.getElementById('cancel-profile'),
            saveProfile: document.getElementById('save-profile'),
            fontSize: document.getElementById('font-size'),
            fontFamily: document.getElementById('font-family'),
            resetAppearance: document.getElementById('reset-appearance'),
            saveAppearance: document.getElementById('save-appearance'),
            profileVisibility: document.getElementById('profile-visibility'),
            messagePrivacy: document.getElementById('message-privacy'),
            blockedUsersList: document.getElementById('blocked-users-list'),
            blockUserBtn: document.getElementById('block-user-btn'),
            logoutBtn: document.getElementById('logout-btn'),
            helpTopic: document.getElementById('help-topic'),
            feedback: document.getElementById('feedback'),
            sendFeedbackBtn: document.getElementById('send-feedback-btn'),
            
            // Modals
            postModal: document.getElementById('post-modal'),
            postModalTitle: document.getElementById('post-modal-title'),
            postTitle: document.getElementById('post-title'),
            postImages: document.getElementById('post-images'),
            postLocation: document.getElementById('post-location'),
            postBudget: document.getElementById('post-budget'),
            postSleep: document.getElementById('post-sleep'),
            postCleanliness: document.getElementById('post-cleanliness'),
            postNoise: document.getElementById('post-noise'),
            postGuests: document.getElementById('post-guests'),
            postDescription: document.getElementById('post-description'),
            cancelPost: document.getElementById('cancel-post'),
            savePost: document.getElementById('save-post'),
            postModalClose: document.getElementById('post-modal-close'),
            imagePreview: document.getElementById('image-preview'),
            
            contactModal: document.getElementById('contact-modal'),
            contactRecipient: document.getElementById('contact-recipient'),
            contactYourName: document.getElementById('contact-your-name'),
            contactPhone: document.getElementById('contact-phone'),
            contactEmail: document.getElementById('contact-email'),
            contactMessage: document.getElementById('contact-message'),
            cancelContact: document.getElementById('cancel-contact'),
            sendContact: document.getElementById('send-contact'),
            contactModalClose: document.getElementById('contact-modal-close'),
            
            commentsModal: document.getElementById('comments-modal'),
            commentsSection: document.getElementById('comments-section'),
            commentInput: document.getElementById('comment-input'),
            postCommentBtn: document.getElementById('post-comment-btn'),
            commentsModalClose: document.getElementById('comments-modal-close'),
            
            callModal: document.getElementById('call-modal'),
            callAvatar: document.getElementById('call-avatar'),
            callerName: document.getElementById('caller-name'),
            acceptCall: document.getElementById('accept-call'),
            declineCall: document.getElementById('decline-call'),
            callModalClose: document.getElementById('call-modal-close'),
            
            blockUserModal: document.getElementById('block-user-modal'),
            blockUsername: document.getElementById('block-username'),
            blockReason: document.getElementById('block-reason'),
            cancelBlock: document.getElementById('cancel-block'),
            confirmBlock: document.getElementById('confirm-block'),
            blockUserModalClose: document.getElementById('block-user-modal-close'),
            
            newChatModal: document.getElementById('new-chat-modal'),
            userSearch: document.getElementById('user-search'),
            usersList: document.getElementById('users-list'),
            newChatModalClose: document.getElementById('new-chat-modal-close'),
            
            // User Info
            homeAvatar: document.getElementById('home-avatar'),
            welcomeMessage: document.getElementById('welcome-message')
        };

        // Utility Functions
        const utils = {
            formatDate: (date) => {
                const now = new Date();
                const diffMs = now - date;
                const diffMins = Math.floor(diffMs / 60000);
                const diffHours = Math.floor(diffMs / 3600000);
                const diffDays = Math.floor(diffMs / 86400000);
                
                if (diffMins < 1) return "Just now";
                if (diffMins < 60) return `${diffMins} min ago`;
                if (diffHours < 24) return `${diffHours} hr ago`;
                if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
                
                return date.toLocaleDateString();
            },
            
            formatTime: (date) => {
                return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            },
            
            debounce: (func, wait) => {
                let timeout;
                return function executedFunction(...args) {
                    const later = () => {
                        clearTimeout(timeout);
                        func(...args);
                    };
                    clearTimeout(timeout);
                    timeout = setTimeout(later, wait);
                };
            },
            
            generateId: () => {
                return Date.now() + Math.floor(Math.random() * 1000);
            },
            
            getUserById: (id) => {
                return state.users.find(user => user.id === id);
            },
            
            getPostById: (id) => {
                return state.posts.find(post => post.id === id);
            },
            
            updateNotificationCounters: () => {
                // Update message counter
                const unreadMessages = state.conversations.reduce((count, conversation) => {
                    return count + conversation.unread;
                }, 0);
                
                if (unreadMessages > 0) {
                    elements.messageCounter.textContent = unreadMessages;
                    elements.messageCounter.style.display = 'flex';
                    elements.mobileMessageCounter.textContent = unreadMessages;
                    elements.mobileMessageCounter.style.display = 'flex';
                } else {
                    elements.messageCounter.style.display = 'none';
                    elements.mobileMessageCounter.style.display = 'none';
                }
                
                // Update notification counter
                const unreadNotifications = state.notifications.filter(n => !n.read).length;
                
                if (unreadNotifications > 0) {
                    elements.notificationCounter.textContent = unreadNotifications;
                    elements.notificationCounter.style.display = 'flex';
                    elements.mobileNotificationCounter.textContent = unreadNotifications;
                    elements.mobileNotificationCounter.style.display = 'flex';
                } else {
                    elements.notificationCounter.style.display = 'none';
                    elements.mobileNotificationCounter.style.display = 'none';
                }
            },
            
            sendEmail: (subject, body) => {
                // In a real application, this would send an email to the server
                // For demo purposes, we'll just log it and show a success message
                console.log(`Sending email to: drilebawalter41@gmail.com`);
                console.log(`Subject: ${subject}`);
                console.log(`Body: ${body}`);
                
                // Simulate email sending
                return new Promise((resolve) => {
                    setTimeout(() => {
                        resolve(true);
                    }, 1000);
                });
            }
        };

        // Render Functions
        const render = {
            homePage: () => {
                // Filter posts based on active filter and search query
                let filteredPosts = state.posts;
                
                if (state.activeFilter !== "all") {
                    filteredPosts = filteredPosts.filter(post => {
                        switch (state.activeFilter) {
                            case "near-university":
                                return post.location.toLowerCase().includes("university");
                            case "budget-500-700":
                                return post.budget.includes("500") || post.budget.includes("600") || post.budget.includes("700");
                            case "quiet":
                                return post.noise.toLowerCase().includes("quiet");
                            case "tidy":
                                return post.cleanliness.toLowerCase().includes("tidy");
                            case "non-smoker":
                                // Assuming non-smoker is a property we'd have in a real app
                                return true;
                            default:
                                return true;
                        }
                    });
                }
                
                if (state.searchQuery) {
                    const query = state.searchQuery.toLowerCase();
                    filteredPosts = filteredPosts.filter(post => {
                        const user = utils.getUserById(post.userId);
                        return post.title.toLowerCase().includes(query) ||
                               post.description.toLowerCase().includes(query) ||
                               post.location.toLowerCase().includes(query) ||
                               (user && user.firstName.toLowerCase().includes(query));
                    });
                }
                
                // Render posts
                if (filteredPosts.length === 0) {
                    elements.postGrid.innerHTML = `
                        <div class="empty-state">
                            <i class="fas fa-search"></i>
                            <h3>No posts found</h3>
                            <p>Try adjusting your search criteria or create a new post</p>
                        </div>
                    `;
                } else {
                    elements.postGrid.innerHTML = filteredPosts.map(post => {
                        const user = utils.getUserById(post.userId);
                        const isOwnPost = state.currentUser && post.userId === state.currentUser.id;
                        
                        return `
                        <div class="post-card" data-post-id="${post.id}">
                            <div class="post-image" style="background-image: url('${post.images[0] || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'}')"></div>
                            <div class="post-content">
                                <div class="post-header">
                                    <div class="post-avatar" style="background-image: url('${user.avatar || ''}')"></div>
                                    <div>
                                        <div class="post-user">${user.firstName} ${user.lastName}</div>
                                        <div class="post-date">${utils.formatDate(post.createdAt)}</div>
                                    </div>
                                </div>
                                <div class="post-details">
                                    <div class="post-detail">
                                        <i class="fas fa-map-marker-alt"></i>
                                        <span>${post.location}</span>
                                    </div>
                                    <div class="post-detail">
                                        <i class="fas fa-dollar-sign"></i>
                                        <span>${post.budget}</span>
                                    </div>
                                    <div class="post-detail">
                                        <i class="fas fa-bed"></i>
                                        <span>Sleeps: ${post.sleep}</span>
                                    </div>
                                    <div class="post-detail">
                                        <i class="fas fa-broom"></i>
                                        <span>Cleanliness: ${post.cleanliness}</span>
                                    </div>
                                    <div class="post-detail">
                                        <i class="fas fa-volume-up"></i>
                                        <span>Noise: ${post.noise}</span>
                                    </div>
                                    <div class="post-detail">
                                        <i class="fas fa-users"></i>
                                        <span>Guests: ${post.guests}</span>
                                    </div>
                                    <div class="post-detail">
                                        <i class="fas fa-heart"></i>
                                        <span>Compatibility: ${post.compatibility}%</span>
                                    </div>
                                </div>
                                <div class="post-actions">
                                    <div class="post-action like-action" data-post-id="${post.id}">
                                        <i class="${post.userLiked ? 'fas' : 'far'} fa-heart"></i>
                                        <span>${post.likes}</span>
                                    </div>
                                    <div class="post-action comment-action" data-post-id="${post.id}">
                                        <i class="far fa-comment"></i>
                                        <span>${post.comments.length}</span>
                                    </div>
                                    <div class="post-action save-action" data-post-id="${post.id}">
                                        <i class="${post.userSaved ? 'fas' : 'far'} fa-bookmark"></i>
                                        <span>Save</span>
                                    </div>
                                    ${!isOwnPost ? `
                                    <div class="post-action contact-action" data-post-id="${post.id}" data-user-id="${post.userId}">
                                        <i class="fas fa-envelope"></i>
                                        <span>Contact</span>
                                    </div>
                                    <div class="post-action call-action" data-user-id="${post.userId}">
                                        <i class="fas fa-phone"></i>
                                        <span>Call</span>
                                    </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    `}).join('');
                    
                    // Add event listeners to post actions
                    document.querySelectorAll('.like-action').forEach(button => {
                        button.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            actions.toggleLike(postId);
                        });
                    });
                    
                    document.querySelectorAll('.save-action').forEach(button => {
                        button.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            actions.toggleSave(postId);
                        });
                    });
                    
                    document.querySelectorAll('.contact-action').forEach(button => {
                        button.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            const userId = parseInt(button.getAttribute('data-user-id'));
                            actions.openContactModal(postId, userId);
                        });
                    });
                    
                    document.querySelectorAll('.comment-action').forEach(button => {
                        button.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            actions.openCommentsModal(postId);
                        });
                    });
                    
                    document.querySelectorAll('.call-action').forEach(button => {
                        button.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const userId = parseInt(button.getAttribute('data-user-id'));
                            actions.initiateCall(userId);
                        });
                    });
                }
            },
            
            matchesPage: () => {
                // Render top matches (posts with high compatibility that user has contacted)
                const topMatches = state.posts.filter(post => post.compatibility > 85);
                
                if (topMatches.length === 0) {
                    elements.topMatchesGrid.innerHTML = `
                        <div class="empty-state">
                            <i class="fas fa-heart"></i>
                            <h3>No matches yet</h3>
                            <p>Start interacting with posts to see your matches here</p>
                        </div>
                    `;
                } else {
                    elements.topMatchesGrid.innerHTML = topMatches.map(post => {
                        const user = utils.getUserById(post.userId);
                        const isOwnPost = state.currentUser && post.userId === state.currentUser.id;
                        
                        return `
                        <div class="post-card match-card" data-post-id="${post.id}">
                            <div class="match-badge">${post.compatibility}% Match</div>
                            <div class="post-image" style="background-image: url('${post.images[0] || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'}')"></div>
                            <div class="post-content">
                                <div class="post-header">
                                    <div class="post-avatar" style="background-image: url('${user.avatar || ''}')"></div>
                                    <div>
                                        <div class="post-user">${user.firstName} ${user.lastName}</div>
                                        <div class="post-date">Contacted ${utils.formatDate(post.createdAt)}</div>
                                    </div>
                                </div>
                                <div class="post-details">
                                    <div class="post-detail">
                                        <i class="fas fa-map-marker-alt"></i>
                                        <span>${post.location}</span>
                                    </div>
                                    <div class="post-detail">
                                        <i class="fas fa-dollar-sign"></i>
                                        <span>${post.budget}</span>
                                    </div>
                                    <div class="post-detail">
                                        <i class="fas fa-heart"></i>
                                        <span>Compatibility: ${post.compatibility}%</span>
                                    </div>
                                </div>
                                <div class="post-actions">
                                    ${!isOwnPost ? `
                                    <div class="post-action" data-user-id="${post.userId}">
                                        <i class="fas fa-envelope"></i>
                                        <span>Message</span>
                                    </div>
                                    <div class="post-action call-action" data-user-id="${post.userId}">
                                        <i class="fas fa-phone"></i>
                                        <span>Call</span>
                                    </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    `}).join('');
                }
                
                // Render most viewed posts
                const viewedPosts = [...state.posts].sort((a, b) => b.views - a.views).slice(0, 3);
                
                if (viewedPosts.length === 0) {
                    elements.viewedPostsGrid.innerHTML = `
                        <div class="empty-state">
                            <i class="fas fa-eye"></i>
                            <h3>No viewed posts</h3>
                            <p>Posts you view will appear here</p>
                        </div>
                    `;
                } else {
                    elements.viewedPostsGrid.innerHTML = viewedPosts.map(post => {
                        const user = utils.getUserById(post.userId);
                        const isOwnPost = state.currentUser && post.userId === state.currentUser.id;
                        
                        return `
                        <div class="post-card" data-post-id="${post.id}">
                            <div class="post-image" style="background-image: url('${post.images[0] || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'}')"></div>
                            <div class="post-content">
                                <div class="post-header">
                                    <div class="post-avatar" style="background-image: url('${user.avatar || ''}')"></div>
                                    <div>
                                        <div class="post-user">${user.firstName} ${user.lastName}</div>
                                        <div class="post-date">Viewed ${post.views} times</div>
                                    </div>
                                </div>
                                <div class="post-details">
                                    <div class="post-detail">
                                        <i class="fas fa-map-marker-alt"></i>
                                        <span>${post.location}</span>
                                    </div>
                                    <div class="post-detail">
                                        <i class="fas fa-dollar-sign"></i>
                                        <span>${post.budget}</span>
                                    </div>
                                    <div class="post-detail">
                                        <i class="fas fa-heart"></i>
                                        <span>Compatibility: ${post.compatibility}%</span>
                                    </div>
                                </div>
                                <div class="post-actions">
                                    <div class="post-action like-action" data-post-id="${post.id}">
                                        <i class="${post.userLiked ? 'fas' : 'far'} fa-heart"></i>
                                        <span>${post.likes}</span>
                                    </div>
                                    ${!isOwnPost ? `
                                    <div class="post-action contact-action" data-post-id="${post.id}" data-user-id="${post.userId}">
                                        <i class="fas fa-envelope"></i>
                                        <span>Contact</span>
                                    </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    `}).join('');
                }
                
                // Add event listeners
                document.querySelectorAll('.call-action').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const userId = parseInt(button.getAttribute('data-user-id'));
                        actions.initiateCall(userId);
                    });
                });
            },
            
            postsPage: () => {
                if (state.userPosts.length === 0) {
                    elements.userPostsList.innerHTML = `
                        <div class="empty-state">
                            <i class="fas fa-list"></i>
                            <h3>No posts yet</h3>
                            <p>Create your first post to start finding roommates</p>
                            <button class="btn" id="create-first-post-btn" style="margin-top: 20px;">Create Your First Post</button>
                        </div>
                    `;
                    
                    document.getElementById('create-first-post-btn').addEventListener('click', () => {
                        elements.postModalTitle.textContent = 'Create New Post';
                        elements.savePost.textContent = 'Create Post';
                        elements.savePost.removeAttribute('data-post-id');
                        
                        // Reset form
                        elements.postTitle.value = '';
                        elements.postLocation.value = '';
                        elements.postDescription.value = '';
                        state.uploadedImages = [];
                        elements.imagePreview.innerHTML = '';
                        
                        elements.postModal.classList.add('active');
                    });
                } else {
                    elements.userPostsList.innerHTML = state.userPosts.map(post => `
                        <div class="user-post" data-post-id="${post.id}">
                            <div class="post-thumbnail" style="background-image: url('${post.images[0] || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'}')"></div>
                            <div class="post-info">
                                <h3>${post.title}</h3>
                                <p><strong>Budget:</strong> ${post.budget} | <strong>Location:</strong> ${post.location}</p>
                                <p><strong>Posted:</strong> ${utils.formatDate(post.createdAt)} | <strong>Views:</strong> ${post.views} | <strong>Likes:</strong> ${post.likes}</p>
                            </div>
                            <div class="post-actions-small">
                                <button class="btn btn-outline edit-post" data-post-id="${post.id}"><i class="fas fa-edit"></i> Edit</button>
                                <button class="btn btn-danger delete-post" data-post-id="${post.id}"><i class="fas fa-trash"></i> Delete</button>
                            </div>
                        </div>
                    `).join('');
                    
                    // Add event listeners to post actions
                    document.querySelectorAll('.edit-post').forEach(button => {
                        button.addEventListener('click', (e) => {
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            actions.editPost(postId);
                        });
                    });
                    
                    document.querySelectorAll('.delete-post').forEach(button => {
                        button.addEventListener('click', (e) => {
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            actions.deletePost(postId);
                        });
                    });
                }
            },
            
            messagesPage: () => {
                // Render conversations list
                if (state.conversations.length === 0) {
                    elements.conversationsList.innerHTML = `
                        <div class="empty-state">
                            <i class="fas fa-comments"></i>
                            <h3>No messages yet</h3>
                            <p>Start a conversation with someone to see your messages here</p>
                        </div>
                    `;
                } else {
                    elements.conversationsList.innerHTML = state.conversations.map(conversation => `
                        <div class="conversation-item ${state.currentConversation === conversation.id ? 'active' : ''}" data-conversation-id="${conversation.id}">
                            <div class="conversation-avatar" style="background-image: url('${conversation.user.avatar || ''}')"></div>
                            <div class="conversation-content">
                                <div class="conversation-name">${conversation.user.name}</div>
                                <div class="conversation-preview">${conversation.messages[conversation.messages.length - 1].text}</div>
                            </div>
                            <div class="conversation-time">${utils.formatDate(conversation.lastActivity)}</div>
                        </div>
                    `).join('');
                    
                    // Add event listeners to conversation items
                    document.querySelectorAll('.conversation-item').forEach(item => {
                        item.addEventListener('click', () => {
                            const conversationId = parseInt(item.getAttribute('data-conversation-id'));
                            actions.selectConversation(conversationId);
                        });
                    });
                }
                
                // Render current conversation if selected
                if (state.currentConversation) {
                    const conversation = state.conversations.find(c => c.id === state.currentConversation);
                    if (conversation) {
                        elements.chatAvatar.style.backgroundImage = `url('${conversation.user.avatar || ''}')`;
                        elements.chatName.textContent = conversation.user.name;
                        elements.chatStatus.textContent = conversation.user.online ? 'Online' : 'Last seen ' + utils.formatDate(conversation.lastActivity);
                        elements.chatStatus.style.color = conversation.user.online ? 'var(--success)' : 'var(--gray)';
                        
                        elements.chatMessages.innerHTML = conversation.messages.map(message => `
                            <div class="message ${message.senderId === state.currentUser.id ? 'sent' : 'received'}">
                                ${message.text}
                                <div class="message-time">${utils.formatTime(message.timestamp)}</div>
                            </div>
                        `).join('');
                        
                        elements.messageInput.disabled = false;
                        elements.sendMessageBtn.disabled = false;
                        
                        // Scroll to bottom of chat
                        elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
                    }
                } else {
                    elements.chatAvatar.style.backgroundImage = '';
                    elements.chatName.textContent = 'Select a conversation';
                    elements.chatStatus.textContent = '';
                    elements.chatMessages.innerHTML = `
                        <div class="message received" id="default-message">
                            Select a conversation to start messaging
                            <div class="message-time">Just now</div>
                        </div>
                    `;
                    elements.messageInput.disabled = true;
                    elements.sendMessageBtn.disabled = true;
                }
            },
            
            notificationsPage: () => {
                if (state.notifications.length === 0) {
                    elements.notificationList.innerHTML = `
                        <div class="empty-state">
                            <i class="fas fa-bell"></i>
                            <h3>No notifications yet</h3>
                            <p>Notifications about your activity will appear here</p>
                        </div>
                    `;
                } else {
                    elements.notificationList.innerHTML = state.notifications.map(notification => `
                        <li class="notification-item ${notification.read ? '' : 'unread'}" data-notification-id="${notification.id}">
                            <div class="notification-icon">
                                <i class="fas fa-${notification.type === 'like' ? 'heart' : notification.type === 'comment' ? 'comment' : notification.type === 'message' ? 'envelope' : 'user-plus'}"></i>
                            </div>
                            <div class="notification-content">
                                <p>${notification.message}</p>
                                <div class="notification-time">${utils.formatDate(notification.timestamp)}</div>
                            </div>
                        </li>
                    `).join('');
                    
                    // Add event listeners to notification items
                    document.querySelectorAll('.notification-item').forEach(item => {
                        item.addEventListener('click', () => {
                            const notificationId = parseInt(item.getAttribute('data-notification-id'));
                            actions.markNotificationAsRead(notificationId);
                        });
                    });
                }
            },
            
            savedProfilesPage: () => {
                const savedPosts = state.posts.filter(post => state.savedPosts.includes(post.id));
                
                if (savedPosts.length === 0) {
                    elements.savedProfilesContent.innerHTML = `
                        <div class="empty-state">
                            <i class="fas fa-bookmark"></i>
                            <h3>No saved profiles</h3>
                            <p>Save interesting roommate profiles to view them here later</p>
                        </div>
                    `;
                } else {
                    elements.savedProfilesContent.innerHTML = `
                        <p>You have ${savedPosts.length} saved profile${savedPosts.length === 1 ? '' : 's'}</p>
                        <div class="post-grid" style="margin-top: 20px;">
                            ${savedPosts.map(post => {
                                const user = utils.getUserById(post.userId);
                                const isOwnPost = state.currentUser && post.userId === state.currentUser.id;
                                
                                return `
                                <div class="post-card" data-post-id="${post.id}">
                                    <div class="post-image" style="background-image: url('${post.images[0] || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'}')"></div>
                                    <div class="post-content">
                                        <div class="post-header">
                                            <div class="post-avatar" style="background-image: url('${user.avatar || ''}')"></div>
                                            <div>
                                                <div class="post-user">${user.firstName} ${user.lastName}</div>
                                                <div class="post-date">${utils.formatDate(post.createdAt)}</div>
                                            </div>
                                        </div>
                                        <div class="post-details">
                                            <div class="post-detail">
                                                <i class="fas fa-map-marker-alt"></i>
                                                <span>${post.location}</span>
                                            </div>
                                            <div class="post-detail">
                                                <i class="fas fa-dollar-sign"></i>
                                                <span>${post.budget}</span>
                                            </div>
                                            <div class="post-detail">
                                                <i class="fas fa-bed"></i>
                                                <span>Sleeps: ${post.sleep}</span>
                                            </div>
                                            <div class="post-detail">
                                                <i class="fas fa-broom"></i>
                                                <span>Cleanliness: ${post.cleanliness}</span>
                                            </div>
                                        </div>
                                        <div class="post-actions">
                                            <div class="post-action like-action" data-post-id="${post.id}">
                                                <i class="${post.userLiked ? 'fas' : 'far'} fa-heart"></i>
                                                <span>${post.likes}</span>
                                            </div>
                                            <div class="post-action save-action" data-post-id="${post.id}">
                                                <i class="${post.userSaved ? 'fas' : 'far'} fa-bookmark"></i>
                                                <span>Unsave</span>
                                            </div>
                                            ${!isOwnPost ? `
                                            <div class="post-action contact-action" data-post-id="${post.id}" data-user-id="${post.userId}">
                                                <i class="fas fa-envelope"></i>
                                                <span>Contact</span>
                                            </div>
                                            ` : ''}
                                        </div>
                                    </div>
                                </div>
                                `;
                            }).join('')}
                        </div>
                    `;
                    
                    // Add event listeners to saved post actions
                    document.querySelectorAll('.like-action').forEach(button => {
                        button.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            actions.toggleLike(postId);
                        });
                    });
                    
                    document.querySelectorAll('.save-action').forEach(button => {
                        button.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            actions.toggleSave(postId);
                        });
                    });
                    
                    document.querySelectorAll('.contact-action').forEach(button => {
                        button.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            const userId = parseInt(button.getAttribute('data-user-id'));
                            actions.openContactModal(postId, userId);
                        });
                    });
                }
            },
            
            settingsPage: () => {
                // Render blocked users list
                if (state.blockedUsers.length === 0) {
                    elements.blockedUsersList.innerHTML = `
                        <div class="empty-state" style="padding: 20px; text-align: center;">
                            <i class="fas fa-user-slash"></i>
                            <p>No blocked users</p>
                        </div>
                    `;
                } else {
                    elements.blockedUsersList.innerHTML = state.blockedUsers.map(user => `
                        <div class="blocked-user" data-user-id="${user.id}">
                            <div class="blocked-user-info">
                                <div class="user-avatar" style="background-image: url('${user.avatar || ''}')"></div>
                                <div>
                                    <div class="post-user">${user.name}</div>
                                    <div class="post-date">Blocked ${utils.formatDate(user.blockedAt)}</div>
                                </div>
                            </div>
                            <button class="btn btn-outline unblock-user" data-user-id="${user.id}">Unblock</button>
                        </div>
                    `).join('');
                    
                    // Add event listeners to unblock buttons
                    document.querySelectorAll('.unblock-user').forEach(button => {
                        button.addEventListener('click', (e) => {
                            const userId = parseInt(button.getAttribute('data-user-id'));
                            actions.unblockUser(userId);
                        });
                    });
                }
            },
            
            commentsModal: (postId) => {
                const post = utils.getPostById(postId);
                if (post) {
                    const user = utils.getUserById(post.userId);
                    elements.commentsSection.innerHTML = `
                        <div class="post-header" style="margin-bottom: 15px;">
                            <div class="post-avatar" style="background-image: url('${user.avatar || ''}')"></div>
                            <div>
                                <div class="post-user">${user.firstName} ${user.lastName}</div>
                                <div class="post-date">${post.title}</div>
                            </div>
                        </div>
                        ${post.comments.length === 0 ? 
                            '<p>No comments yet. Be the first to comment!</p>' : 
                            post.comments.map(comment => {
                                const commentUser = utils.getUserById(comment.userId);
                                return `
                                <div class="comment">
                                    <div class="comment-avatar" style="background-image: url('${commentUser.avatar || ''}')"></div>
                                    <div class="comment-content">
                                        <div class="comment-header">
                                            <div class="comment-user">${commentUser.firstName} ${commentUser.lastName}</div>
                                            <div class="comment-time">${utils.formatDate(comment.timestamp)}</div>
                                        </div>
                                        <div class="comment-text">${comment.text}</div>
                                        <div class="comment-actions">
                                            <span class="comment-action like-comment" data-comment-id="${comment.id}" data-post-id="${postId}">
                                                <i class="${comment.likes > 0 ? 'fas' : 'far'} fa-heart"></i> ${comment.likes || 0}
                                            </span>
                                            <span class="comment-action reply-comment" data-comment-id="${comment.id}" data-post-id="${postId}">
                                                Reply
                                            </span>
                                        </div>
                                        ${comment.replies && comment.replies.length > 0 ? `
                                        <div class="reply-section">
                                            ${comment.replies.map(reply => {
                                                const replyUser = utils.getUserById(reply.userId);
                                                return `
                                                <div class="comment">
                                                    <div class="comment-avatar" style="background-image: url('${replyUser.avatar || ''}')"></div>
                                                    <div class="comment-content">
                                                        <div class="comment-header">
                                                            <div class="comment-user">${replyUser.firstName} ${replyUser.lastName}</div>
                                                            <div class="comment-time">${utils.formatDate(reply.timestamp)}</div>
                                                        </div>
                                                        <div class="comment-text">${reply.text}</div>
                                                        <div class="comment-actions">
                                                            <span class="comment-action like-comment" data-comment-id="${reply.id}" data-post-id="${postId}">
                                                                <i class="${reply.likes > 0 ? 'fas' : 'far'} fa-heart"></i> ${reply.likes || 0}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                `;
                                            }).join('')}
                                        </div>
                                        ` : ''}
                                    </div>
                                </div>
                                `;
                            }).join('')}
                    `;
                    
                    // Add event listeners to comment actions
                    document.querySelectorAll('.like-comment').forEach(button => {
                        button.addEventListener('click', (e) => {
                            const commentId = parseInt(button.getAttribute('data-comment-id'));
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            actions.toggleCommentLike(postId, commentId);
                        });
                    });
                    
                    document.querySelectorAll('.reply-comment').forEach(button => {
                        button.addEventListener('click', (e) => {
                            const commentId = parseInt(button.getAttribute('data-comment-id'));
                            const postId = parseInt(button.getAttribute('data-post-id'));
                            actions.replyToComment(postId, commentId);
                        });
                    });
                    
                    // Set up comment posting
                    elements.postCommentBtn.onclick = () => {
                        const commentText = elements.commentInput.value.trim();
                        if (commentText) {
                            actions.postComment(postId, commentText);
                            elements.commentInput.value = '';
                        }
                    };
                    
                    elements.commentsModal.classList.add('active');
                }
            },
            
            newChatModal: () => {
                // Filter out current user and users already in conversations
                const availableUsers = state.users.filter(user => 
                    user.id !== state.currentUser.id && 
                    !state.conversations.some(conv => conv.userId === user.id)
                );
                
                if (availableUsers.length === 0) {
                    elements.usersList.innerHTML = `
                        <div class="empty-state" style="padding: 20px; text-align: center;">
                            <i class="fas fa-users"></i>
                            <p>No available users to chat with</p>
                        </div>
                    `;
                } else {
                    elements.usersList.innerHTML = availableUsers.map(user => `
                        <div class="conversation-item" data-user-id="${user.id}">
                            <div class="conversation-avatar" style="background-image: url('${user.avatar || ''}')"></div>
                            <div class="conversation-content">
                                <div class="conversation-name">${user.firstName} ${user.lastName}</div>
                                <div class="conversation-preview">Click to start a conversation</div>
                            </div>
                        </div>
                    `).join('');
                    
                    // Add event listeners to user items
                    document.querySelectorAll('.conversation-item[data-user-id]').forEach(item => {
                        item.addEventListener('click', () => {
                            const userId = parseInt(item.getAttribute('data-user-id'));
                            actions.startNewConversation(userId);
                        });
                    });
                }
                
                elements.newChatModal.classList.add('active');
            }
        };

        // Action Functions
        const actions = {
            login: (email, password) => {
                // In a real app, this would validate against a server
                // For demo purposes, we'll use a simple check
                if (email && password) {
                    // Check if user exists
                    let user = state.users.find(u => u.email === email);
                    
                    if (!user) {
                        alert('User not found. Please register first.');
                        return;
                    }
                    
                    state.currentUser = user;
                    
                    // Show main app and hide auth pages
                    elements.authPages.style.display = 'none';
                    elements.mainApp.style.display = 'block';
                    
                    // Initialize user data
                    actions.initializeUserData();
                    
                    // Show success message
                    alert('Login successful!');
                } else {
                    alert('Please enter both email and password.');
                }
            },
            
            register: (userData) => {
                // In a real app, this would send data to a server
                // For demo, we'll create a new user
                const newUser = {
                    id: utils.generateId(),
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    username: userData.firstName.toLowerCase() + userData.lastName.toLowerCase().charAt(0),
                    email: userData.email,
                    phone: userData.phone,
                    avatar: "",
                    location: "",
                    bio: "",
                    budget: "Ugx300,000-400,000",
                    sleep: "Moderate (11pm-7am)",
                    cleanliness: "Moderately tidy",
                    noise: "Quiet preferred",
                    guests: "Occasional visitors okay"
                };
                
                state.users.push(newUser);
                
                // Show success message and redirect to login
                alert('Registration successful! Please sign in with your credentials.');
                
                // Switch to login page
                elements.registerPage.classList.remove('active');
                elements.loginPage.classList.add('active');
            },
            
            initializeUserData: () => {
                // Set user info in home page
                elements.homeAvatar.style.backgroundImage = `url('${state.currentUser.avatar}')`;
                elements.welcomeMessage.textContent = `Welcome back, ${state.currentUser.firstName}!`;
                
                // Set profile form values
                elements.fullName.value = `${state.currentUser.firstName} ${state.currentUser.lastName}`;
                elements.username.value = state.currentUser.username;
                elements.phone.value = state.currentUser.phone;
                elements.location.value = state.currentUser.location;
                elements.bio.value = state.currentUser.bio;
                elements.budget.value = state.currentUser.budget;
                
                // Set selects to current values (simplified for demo)
                // In a real app, we would set the selected options based on current values
                
                // Set profile image preview
                elements.profileImagePreview.style.backgroundImage = `url('${state.currentUser.avatar}')`;
                
                // Render initial pages
                render.homePage();
                render.matchesPage();
                render.postsPage();
                render.messagesPage();
                render.notificationsPage();
                render.savedProfilesPage();
                render.settingsPage();
                
                // Update notification counters
                utils.updateNotificationCounters();
            },
            
            toggleLike: (postId) => {
                const post = utils.getPostById(postId);
                if (post) {
                    post.userLiked = !post.userLiked;
                    post.likes += post.userLiked ? 1 : -1;
                    
                    // Add notification if liked
                    if (post.userLiked && post.userId !== state.currentUser.id) {
                        const user = utils.getUserById(post.userId);
                        state.notifications.unshift({
                            id: utils.generateId(),
                            type: "like",
                            message: `${state.currentUser.firstName} liked your post`,
                            timestamp: new Date(),
                            read: false,
                            postId: postId
                        });
                        
                        // Update notification counter
                        utils.updateNotificationCounters();
                    }
                    
                    render.homePage();
                    render.matchesPage();
                    render.savedProfilesPage();
                }
            },
            
            toggleSave: (postId) => {
                const post = utils.getPostById(postId);
                if (post) {
                    post.userSaved = !post.userSaved;
                    
                    if (post.userSaved) {
                        if (!state.savedPosts.includes(postId)) {
                            state.savedPosts.push(postId);
                        }
                    } else {
                        state.savedPosts = state.savedPosts.filter(id => id !== postId);
                    }
                    
                    render.homePage();
                    render.savedProfilesPage();
                }
            },
            
            openContactModal: (postId, userId) => {
                // Prevent users from contacting themselves
                if (userId === state.currentUser.id) {
                    alert("You cannot contact yourself.");
                    return;
                }
                
                const post = utils.getPostById(postId);
                const user = utils.getUserById(userId);
                
                if (post && user) {
                    elements.contactRecipient.value = `${user.firstName} ${user.lastName}`;
                    elements.contactYourName.value = `${state.currentUser.firstName} ${state.currentUser.lastName}`;
                    elements.contactPhone.value = state.currentUser.phone;
                    elements.contactEmail.value = state.currentUser.email;
                    elements.contactMessage.value = `Hi ${user.firstName}, I saw your post and we seem to have very compatible living preferences. I'd love to connect and discuss potentially rooming together. Please let me know when would be a good time to chat!`;
                    
                    elements.contactModal.classList.add('active');
                }
            },
            
            sendContactMessage: () => {
                const recipient = elements.contactRecipient.value;
                const message = elements.contactMessage.value;
                
                // In a real app, this would send the message to the server
                alert(`Message sent to ${recipient}!`);
                
                elements.contactModal.classList.remove('active');
                
                // Add notification
                state.notifications.unshift({
                    id: utils.generateId(),
                    type: "message",
                    message: `Your message to ${recipient} was sent`,
                    timestamp: new Date(),
                    read: false
                });
                
                // Update notification counter
                utils.updateNotificationCounters();
                
                render.notificationsPage();
            },
            
            openCommentsModal: (postId) => {
                render.commentsModal(postId);
            },
            
            postComment: (postId, commentText) => {
                const post = utils.getPostById(postId);
                if (post) {
                    const newComment = {
                        id: utils.generateId(),
                        userId: state.currentUser.id,
                        text: commentText,
                        timestamp: new Date(),
                        likes: 0,
                        replies: []
                    };
                    
                    post.comments.push(newComment);
                    
                    // Add notification if commenting on someone else's post
                    if (post.userId !== state.currentUser.id) {
                        const postUser = utils.getUserById(post.userId);
                        state.notifications.unshift({
                            id: utils.generateId(),
                            type: "comment",
                            message: `${state.currentUser.firstName} commented on your post: "${commentText}"`,
                            timestamp: new Date(),
                            read: false,
                            postId: postId
                        });
                        
                        // Update notification counter
                        utils.updateNotificationCounters();
                    }
                    
                    // Re-render comments
                    render.commentsModal(postId);
                    
                    // Update comment count on home page
                    render.homePage();
                }
            },
            
            toggleCommentLike: (postId, commentId) => {
                const post = utils.getPostById(postId);
                if (post) {
                    // Find the comment (could be a top-level comment or a reply)
                    let comment = null;
                    
                    // Check top-level comments
                    comment = post.comments.find(c => c.id === commentId);
                    
                    // If not found, check replies
                    if (!comment) {
                        for (const topComment of post.comments) {
                            if (topComment.replies) {
                                comment = topComment.replies.find(r => r.id === commentId);
                                if (comment) break;
                            }
                        }
                    }
                    
                    if (comment) {
                        // Toggle like
                        comment.likes = comment.likes || 0;
                        comment.userLiked = !comment.userLiked;
                        comment.likes += comment.userLiked ? 1 : -1;
                        
                        // Re-render comments
                        render.commentsModal(postId);
                    }
                }
            },
            
            replyToComment: (postId, commentId) => {
                const replyText = prompt("Enter your reply:");
                if (replyText && replyText.trim()) {
                    const post = utils.getPostById(postId);
                    if (post) {
                        // Find the comment to reply to
                        const comment = post.comments.find(c => c.id === commentId);
                        if (comment) {
                            if (!comment.replies) {
                                comment.replies = [];
                            }
                            
                            const newReply = {
                                id: utils.generateId(),
                                userId: state.currentUser.id,
                                text: replyText.trim(),
                                timestamp: new Date(),
                                likes: 0
                            };
                            
                            comment.replies.push(newReply);
                            
                            // Add notification if replying to someone else's comment
                            if (comment.userId !== state.currentUser.id) {
                                const commentUser = utils.getUserById(comment.userId);
                                state.notifications.unshift({
                                    id: utils.generateId(),
                                    type: "comment",
                                    message: `${state.currentUser.firstName} replied to your comment`,
                                    timestamp: new Date(),
                                    read: false,
                                    postId: postId
                                });
                                
                                // Update notification counter
                                utils.updateNotificationCounters();
                            }
                            
                            // Re-render comments
                            render.commentsModal(postId);
                        }
                    }
                }
            },
            
            initiateCall: (userId) => {
                // Prevent users from calling themselves
                if (userId === state.currentUser.id) {
                    alert("You cannot call yourself.");
                    return;
                }
                
                const user = utils.getUserById(userId);
                if (user) {
                    // In a real app, this would initiate a WebRTC call
                    // For demo, we'll show the call modal
                    elements.callAvatar.style.backgroundImage = `url('${user.avatar || ''}')`;
                    elements.callerName.textContent = `${user.firstName} ${user.lastName}`;
                    elements.callModal.classList.add('active');
                }
            },
            
            handleImageUpload: (event) => {
                const files = event.target.files;
                state.uploadedImages = [];
                elements.imagePreview.innerHTML = '';
                
                for (let i = 0; i < files.length; i++) {
                    const file = files[i];
                    const reader = new FileReader();
                    
                    reader.onload = (e) => {
                        const imageUrl = e.target.result;
                        state.uploadedImages.push(imageUrl);
                        
                        const imageElement = document.createElement('div');
                        imageElement.className = 'uploaded-image';
                        imageElement.style.backgroundImage = `url('${imageUrl}')`;
                        
                        const removeButton = document.createElement('button');
                        removeButton.className = 'remove-image';
                        removeButton.innerHTML = '&times;';
                        removeButton.onclick = () => {
                            imageElement.remove();
                            state.uploadedImages = state.uploadedImages.filter(img => img !== imageUrl);
                        };
                        
                        imageElement.appendChild(removeButton);
                        elements.imagePreview.appendChild(imageElement);
                    };
                    
                    reader.readAsDataURL(file);
                }
            },
            
            createPost: () => {
                if (state.uploadedImages.length === 0) {
                    alert('Please upload at least one image of your hostel');
                    return;
                }
                
                const newPost = {
                    id: utils.generateId(),
                    userId: state.currentUser.id,
                    title: elements.postTitle.value,
                    description: elements.postDescription.value,
                    images: state.uploadedImages,
                    location: elements.postLocation.value,
                    budget: elements.postBudget.value + "/month",
                    sleep: elements.postSleep.value,
                    cleanliness: elements.postCleanliness.value,
                    noise: elements.postNoise.value,
                    guests: elements.postGuests.value,
                    likes: 0,
                    comments: [],
                    saves: 0,
                    compatibility: Math.floor(Math.random() * 30) + 70, // Random compatibility between 70-99
                    createdAt: new Date(),
                    userLiked: false,
                    userSaved: false,
                    views: 0
                };
                
                state.userPosts.unshift(newPost);
                state.posts.unshift(newPost);
                
                elements.postModal.classList.remove('active');
                
                // Reset form and images
                elements.postTitle.value = '';
                elements.postLocation.value = '';
                elements.postDescription.value = '';
                state.uploadedImages = [];
                elements.imagePreview.innerHTML = '';
                
                render.homePage();
                render.postsPage();
                
                alert('Post created successfully!');
            },
            
            editPost: (postId) => {
                const post = state.userPosts.find(p => p.id === postId);
                if (post) {
                    elements.postModalTitle.textContent = 'Edit Post';
                    elements.postTitle.value = post.title;
                    elements.postLocation.value = post.location;
                    elements.postBudget.value = post.budget.replace('/month', '');
                    elements.postSleep.value = post.sleep;
                    elements.postCleanliness.value = post.cleanliness;
                    elements.postNoise.value = post.noise;
                    elements.postGuests.value = post.guests;
                    elements.postDescription.value = post.description;
                    
                    // Load images
                    state.uploadedImages = [...post.images];
                    elements.imagePreview.innerHTML = '';
                    state.uploadedImages.forEach(imageUrl => {
                        const imageElement = document.createElement('div');
                        imageElement.className = 'uploaded-image';
                        imageElement.style.backgroundImage = `url('${imageUrl}')`;
                        
                        const removeButton = document.createElement('button');
                        removeButton.className = 'remove-image';
                        removeButton.innerHTML = '&times;';
                        removeButton.onclick = () => {
                            imageElement.remove();
                            state.uploadedImages = state.uploadedImages.filter(img => img !== imageUrl);
                        };
                        
                        imageElement.appendChild(removeButton);
                        elements.imagePreview.appendChild(imageElement);
                    });
                    
                    // Change save button text
                    elements.savePost.textContent = 'Update Post';
                    
                    elements.postModal.classList.add('active');
                    
                    // Store the post ID for updating
                    elements.savePost.setAttribute('data-post-id', postId);
                }
            },
            
            updatePost: (postId) => {
                const post = state.userPosts.find(p => p.id === postId);
                const mainPost = state.posts.find(p => p.id === postId);
                
                if (post && mainPost) {
                    post.title = elements.postTitle.value;
                    post.description = elements.postDescription.value;
                    post.location = elements.postLocation.value;
                    post.budget = elements.postBudget.value + "/month";
                    post.sleep = elements.postSleep.value;
                    post.cleanliness = elements.postCleanliness.value;
                    post.noise = elements.postNoise.value;
                    post.guests = elements.postGuests.value;
                    post.images = state.uploadedImages;
                    
                    // Update main post as well
                    mainPost.title = elements.postTitle.value;
                    mainPost.description = elements.postDescription.value;
                    mainPost.location = elements.postLocation.value;
                    mainPost.budget = elements.postBudget.value + "/month";
                    mainPost.sleep = elements.postSleep.value;
                    mainPost.cleanliness = elements.postCleanliness.value;
                    mainPost.noise = elements.postNoise.value;
                    mainPost.guests = elements.postGuests.value;
                    mainPost.images = state.uploadedImages;
                    
                    elements.postModal.classList.remove('active');
                    
                    // Reset form and button
                    elements.postModalTitle.textContent = 'Create New Post';
                    elements.savePost.textContent = 'Create Post';
                    elements.savePost.removeAttribute('data-post-id');
                    
                    render.homePage();
                    render.postsPage();
                    
                    alert('Post updated successfully!');
                }
            },
            
            deletePost: (postId) => {
                if (confirm('Are you sure you want to delete this post?')) {
                    state.userPosts = state.userPosts.filter(p => p.id !== postId);
                    state.posts = state.posts.filter(p => p.id !== postId);
                    
                    render.homePage();
                    render.postsPage();
                    
                    alert('Post deleted successfully!');
                }
            },
            
            selectConversation: (conversationId) => {
                state.currentConversation = conversationId;
                
                // Mark conversation as read
                const conversation = state.conversations.find(c => c.id === conversationId);
                if (conversation) {
                    conversation.unread = 0;
                    utils.updateNotificationCounters();
                }
                
                render.messagesPage();
            },
            
            sendMessage: () => {
                if (state.currentConversation && elements.messageInput.value.trim()) {
                    const conversation = state.conversations.find(c => c.id === state.currentConversation);
                    if (conversation) {
                        const newMessage = {
                            id: utils.generateId(),
                            senderId: state.currentUser.id,
                            text: elements.messageInput.value.trim(),
                            timestamp: new Date()
                        };
                        
                        conversation.messages.push(newMessage);
                        conversation.lastActivity = new Date();
                        
                        elements.messageInput.value = '';
                        render.messagesPage();
                    }
                }
            },
            
            startNewConversation: (userId) => {
                const user = utils.getUserById(userId);
                if (user) {
                    // Check if conversation already exists
                    let conversation = state.conversations.find(c => c.userId === userId);
                    
                    if (!conversation) {
                        // Create new conversation
                        conversation = {
                            id: utils.generateId(),
                            userId: userId,
                            user: {
                                id: user.id,
                                name: `${user.firstName} ${user.lastName}`,
                                avatar: user.avatar,
                                online: true
                            },
                            messages: [
                                {
                                    id: utils.generateId(),
                                    senderId: state.currentUser.id,
                                    text: "Hello! I'd like to connect with you about finding a roommate.",
                                    timestamp: new Date()
                                }
                            ],
                            lastActivity: new Date(),
                            unread: 0
                        };
                        
                        state.conversations.push(conversation);
                    }
                    
                    // Close modal and select the conversation
                    elements.newChatModal.classList.remove('active');
                    actions.selectConversation(conversation.id);
                    
                    // Navigate to messages page
                    document.querySelectorAll('.nav-link').forEach(item => {
                        item.classList.remove('active');
                    });
                    
                    document.querySelector('[data-page="messages"]').classList.add('active');
                    
                    // Hide all pages
                    elements.pages.forEach(page => {
                        page.classList.remove('active');
                    });
                    
                    // Show messages page
                    document.getElementById('messages').classList.add('active');
                    
                    // Render messages page
                    render.messagesPage();
                }
            },
            
            markAllNotificationsAsRead: () => {
                state.notifications.forEach(notification => {
                    notification.read = true;
                });
                
                // Update notification counter
                utils.updateNotificationCounters();
                
                render.notificationsPage();
            },
            
            markNotificationAsRead: (notificationId) => {
                const notification = state.notifications.find(n => n.id === notificationId);
                if (notification) {
                    notification.read = true;
                    
                    // Update notification counter
                    utils.updateNotificationCounters();
                    
                    render.notificationsPage();
                }
            },
            
            saveProfile: () => {
                const nameParts = elements.fullName.value.split(' ');
                state.currentUser.firstName = nameParts[0] || '';
                state.currentUser.lastName = nameParts.slice(1).join(' ') || '';
                state.currentUser.username = elements.username.value;
                state.currentUser.phone = elements.phone.value;
                state.currentUser.location = elements.location.value;
                state.currentUser.bio = elements.bio.value;
                state.currentUser.budget = elements.budget.value;
                state.currentUser.sleep = elements.sleep.value;
                state.currentUser.cleanliness = elements.cleanliness.value;
                state.currentUser.noise = elements.noise.value;
                state.currentUser.guests = elements.guests.value;
                
                // Update home page
                elements.welcomeMessage.textContent = `Welcome back, ${state.currentUser.firstName}!`;
                
                alert('Profile updated successfully!');
            },
            
            saveAppearance: () => {
                const fontSize = elements.fontSize.value;
                const fontFamily = elements.fontFamily.value;
                
                // In a real app, this would save to localStorage or a server
                document.documentElement.style.setProperty('--font-size', 
                    fontSize === 'Small' ? '14px' : 
                    fontSize === 'Medium' ? '16px' : 
                    fontSize === 'Large' ? '18px' : '20px');
                
                document.documentElement.style.setProperty('--font-family', 
                    fontFamily === 'Default (Segoe UI)' ? 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' :
                    fontFamily === 'Arial' ? 'Arial, sans-serif' :
                    fontFamily === 'Georgia' ? 'Georgia, serif' :
                    fontFamily === 'Helvetica' ? 'Helvetica, sans-serif' : 'Times New Roman, serif');
                
                alert('Appearance settings saved!');
            },
            
            resetAppearance: () => {
                elements.fontSize.value = 'Medium';
                elements.fontFamily.value = 'Default (Segoe UI)';
                actions.saveAppearance();
            },
            
            blockUser: () => {
                const username = elements.blockUsername.value.trim();
                const reason = elements.blockReason.value.trim();
                
                if (username) {
                    // In a real app, this would check if the user exists and block them
                    const newBlockedUser = {
                        id: utils.generateId(),
                        name: username.charAt(0).toUpperCase() + username.slice(1),
                        username: username,
                        avatar: '',
                        blockedAt: new Date()
                    };
                    
                    state.blockedUsers.push(newBlockedUser);
                    
                    elements.blockUserModal.classList.remove('active');
                    elements.blockUsername.value = '';
                    elements.blockReason.value = '';
                    
                    render.settingsPage();
                    
                    alert(`User ${username} has been blocked.`);
                } else {
                    alert('Please enter a username to block.');
                }
            },
            
            unblockUser: (userId) => {
                state.blockedUsers = state.blockedUsers.filter(user => user.id !== userId);
                render.settingsPage();
                alert('User has been unblocked.');
            },
            
            logout: () => {
                if (confirm('Are you sure you want to logout?')) {
                    // Reset state
                    state.currentUser = null;
                    
                    // Show auth pages and hide main app
                    elements.authPages.style.display = 'block';
                    elements.mainApp.style.display = 'none';
                    
                    // Show login page
                    elements.loginPage.classList.add('active');
                    elements.registerPage.classList.remove('active');
                    
                    alert('You have been logged out.');
                }
            },
            
            sendFeedback: () => {
                const topic = elements.helpTopic.value;
                const feedback = elements.feedback.value.trim();
                
                if (feedback) {
                    // Send email with feedback
                    const subject = `RoommateFinder Feedback: ${topic}`;
                    const body = `User Feedback:\n\n${feedback}`;
                    
                    utils.sendEmail(subject, body)
                        .then(success => {
                            if (success) {
                                alert('Thank you for your feedback! We will review it soon.');
                                elements.feedback.value = '';
                            } else {
                                alert('There was an error sending your feedback. Please try again.');
                            }
                        })
                        .catch(error => {
                            console.error('Error sending feedback:', error);
                            alert('There was an error sending your feedback. Please try again.');
                        });
                } else {
                    alert('Please enter your feedback before sending.');
                }
            }
        };

        // Event Listeners
        const initEventListeners = () => {
            // Auth Pages
            elements.loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const password = document.getElementById('login-password').value;
                actions.login(email, password);
            });
            
            elements.registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const userData = {
                    firstName: document.getElementById('register-firstname').value,
                    lastName: document.getElementById('register-lastname').value,
                    email: document.getElementById('register-email').value,
                    phone: document.getElementById('register-phone').value,
                    password: document.getElementById('register-password').value
                };
                
                // Simple validation
                if (userData.password !== document.getElementById('register-confirm-password').value) {
                    alert('Passwords do not match!');
                    return;
                }
                
                actions.register(userData);
            });
            
            elements.goToRegister.addEventListener('click', (e) => {
                e.preventDefault();
                elements.loginPage.classList.remove('active');
                elements.registerPage.classList.add('active');
            });
            
            elements.goToLogin.addEventListener('click', (e) => {
                e.preventDefault();
                elements.registerPage.classList.remove('active');
                elements.loginPage.classList.add('active');
            });
            
            // Mobile Menu Toggle
            elements.mobileMenuToggle.addEventListener('click', () => {
                elements.mobileMenu.classList.toggle('active');
            });
            
            // Navigation
            elements.navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    // Remove active class from all links
                    elements.navLinks.forEach(item => {
                        item.classList.remove('active');
                    });
                    
                    // Add active class to clicked link
                    link.classList.add('active');
                    
                    // Hide all pages
                    elements.pages.forEach(page => {
                        page.classList.remove('active');
                    });
                    
                    // Show selected page
                    const pageId = link.getAttribute('data-page');
                    document.getElementById(pageId).classList.add('active');
                    
                    // Close mobile menu if open
                    elements.mobileMenu.classList.remove('active');
                    
                    // Render the page content
                    switch (pageId) {
                        case 'home':
                            render.homePage();
                            break;
                        case 'matches':
                            render.matchesPage();
                            break;
                        case 'posts':
                            render.postsPage();
                            break;
                        case 'messages':
                            render.messagesPage();
                            break;
                        case 'notifications':
                            render.notificationsPage();
                            break;
                        case 'saved':
                            render.savedProfilesPage();
                            break;
                        case 'settings':
                            render.settingsPage();
                            break;
                    }
                });
            });
            
            // Settings Tabs
            elements.settingsTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    // Remove active class from all tabs
                    elements.settingsTabs.forEach(item => {
                        item.classList.remove('active');
                    });
                    
                    // Add active class to clicked tab
                    tab.classList.add('active');
                    
                    // Hide all settings sections
                    elements.settingsSections.forEach(section => {
                        section.classList.remove('active');
                    });
                    
                    // Show selected section
                    const tabId = tab.getAttribute('data-tab');
                    document.getElementById(tabId + '-settings').classList.add('active');
                });
            });
            
            // Home Page
            elements.searchBtn.addEventListener('click', () => {
                state.searchQuery = elements.searchInput.value;
                render.homePage();
            });
            
            elements.searchInput.addEventListener('keyup', (e) => {
                if (e.key === 'Enter') {
                    state.searchQuery = elements.searchInput.value;
                    render.homePage();
                }
            });
            
            // Debounced search for better performance
            elements.searchInput.addEventListener('input', utils.debounce(() => {
                state.searchQuery = elements.searchInput.value;
                render.homePage();
            }, 300));
            
            elements.filterItems.forEach(filter => {
                filter.addEventListener('click', () => {
                    // Remove active class from all filters
                    elements.filterItems.forEach(item => {
                        item.classList.remove('active');
                    });
                    
                    // Add active class to clicked filter
                    filter.classList.add('active');
                    
                    // Update active filter
                    state.activeFilter = filter.getAttribute('data-filter');
                    render.homePage();
                });
            });
            
            elements.newPostBtn.addEventListener('click', () => {
                elements.postModalTitle.textContent = 'Create New Post';
                elements.savePost.textContent = 'Create Post';
                elements.savePost.removeAttribute('data-post-id');
                
                // Reset form
                elements.postTitle.value = '';
                elements.postLocation.value = '';
                elements.postDescription.value = '';
                state.uploadedImages = [];
                elements.imagePreview.innerHTML = '';
                
                elements.postModal.classList.add('active');
            });
            
            elements.savedProfilesBtn.addEventListener('click', () => {
                // Navigate to saved profiles page
                elements.navLinks.forEach(item => {
                    item.classList.remove('active');
                });
                
                document.querySelector('[data-page="saved"]').classList.add('active');
                
                // Hide all pages
                elements.pages.forEach(page => {
                    page.classList.remove('active');
                });
                
                // Show saved page
                document.getElementById('saved').classList.add('active');
                
                // Render saved profiles
                render.savedProfilesPage();
            });
            
            elements.quickFilterBtn.addEventListener('click', () => {
                // Apply a predefined filter
                state.activeFilter = "near-university";
                
                // Update UI
                elements.filterItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('data-filter') === "near-university") {
                        item.classList.add('active');
                    }
                });
                
                render.homePage();
                alert('Filter applied: Showing posts near university');
            });
            
            // Posts Page
            elements.createPostBtn.addEventListener('click', () => {
                elements.postModalTitle.textContent = 'Create New Post';
                elements.savePost.textContent = 'Create Post';
                elements.savePost.removeAttribute('data-post-id');
                
                // Reset form
                elements.postTitle.value = '';
                elements.postLocation.value = '';
                elements.postDescription.value = '';
                state.uploadedImages = [];
                elements.imagePreview.innerHTML = '';
                
                elements.postModal.classList.add('active');
            });
            
            // Messages Page
            elements.sendMessageBtn.addEventListener('click', actions.sendMessage);
            
            elements.messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    actions.sendMessage();
                }
            });
            
            elements.newChatBtn.addEventListener('click', () => {
                render.newChatModal();
            });
            
            // Notifications Page
            elements.markAllReadBtn.addEventListener('click', actions.markAllNotificationsAsRead);
            
            // Settings Page
            elements.changePhotoBtn.addEventListener('click', () => {
                elements.profileImageInput.click();
            });
            
            elements.profileImageInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        elements.profileImagePreview.style.backgroundImage = `url('${event.target.result}')`;
                        elements.homeAvatar.style.backgroundImage = `url('${event.target.result}')`;
                        state.currentUser.avatar = event.target.result;
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            elements.saveProfile.addEventListener('click', actions.saveProfile);
            
            elements.cancelProfile.addEventListener('click', () => {
                // Reset form to current values
                elements.fullName.value = `${state.currentUser.firstName} ${state.currentUser.lastName}`;
                elements.username.value = state.currentUser.username;
                elements.phone.value = state.currentUser.phone;
                elements.location.value = state.currentUser.location;
                elements.bio.value = state.currentUser.bio;
                elements.budget.value = state.currentUser.budget;
                
                // Note: For selects, we'd need to set the selected option based on current values
                // This is simplified for the demo
            });
            
            elements.saveAppearance.addEventListener('click', actions.saveAppearance);
            
            elements.resetAppearance.addEventListener('click', actions.resetAppearance);
            
            elements.blockUserBtn.addEventListener('click', () => {
                elements.blockUserModal.classList.add('active');
            });
            
            elements.logoutBtn.addEventListener('click', actions.logout);
            
            elements.sendFeedbackBtn.addEventListener('click', actions.sendFeedback);
            
            // Modals
            elements.cancelPost.addEventListener('click', () => {
                elements.postModal.classList.remove('active');
            });
            
            elements.postModalClose.addEventListener('click', () => {
                elements.postModal.classList.remove('active');
            });
            
            elements.savePost.addEventListener('click', () => {
                const postId = elements.savePost.getAttribute('data-post-id');
                if (postId) {
                    actions.updatePost(parseInt(postId));
                } else {
                    actions.createPost();
                }
            });
            
            elements.postImages.addEventListener('change', actions.handleImageUpload);
            
            elements.cancelContact.addEventListener('click', () => {
                elements.contactModal.classList.remove('active');
            });
            
            elements.contactModalClose.addEventListener('click', () => {
                elements.contactModal.classList.remove('active');
            });
            
            elements.sendContact.addEventListener('click', actions.sendContactMessage);
            
            elements.commentsModalClose.addEventListener('click', () => {
                elements.commentsModal.classList.remove('active');
            });
            
            elements.commentInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    actions.postComment();
                }
            });
            
            elements.acceptCall.addEventListener('click', () => {
                alert('Call connected! In a real app, this would establish a WebRTC connection.');
                elements.callModal.classList.remove('active');
            });
            
            elements.declineCall.addEventListener('click', () => {
                alert('Call declined.');
                elements.callModal.classList.remove('active');
            });
            
            elements.callModalClose.addEventListener('click', () => {
                elements.callModal.classList.remove('active');
            });
            
            elements.cancelBlock.addEventListener('click', () => {
                elements.blockUserModal.classList.remove('active');
            });
            
            elements.blockUserModalClose.addEventListener('click', () => {
                elements.blockUserModal.classList.remove('active');
            });
            
            elements.confirmBlock.addEventListener('click', actions.blockUser);
            
            elements.newChatModalClose.addEventListener('click', () => {
                elements.newChatModal.classList.remove('active');
            });
            
            // Close modals when clicking outside
            document.addEventListener('click', (e) => {
                if (e.target.classList.contains('modal')) {
                    e.target.classList.remove('active');
                }
            });
        };

        // Initialize the application
        const init = () => {
            // Initialize event listeners
            initEventListeners();
        };

        // Start the application
        init();