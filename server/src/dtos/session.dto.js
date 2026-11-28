// DTO (Data Transfer Object): A reusable function for formatting and cleaning the secure user data returned by the API.

export const formatSessionDTO = (session, extraData = {}) => {
    if (!session) return null;

    return {
        id: session._id,
        name: session.name,
        userId: session.userId,
        deviceInfo: session.deviceInfo,
        location: session.location,
        tokenCreatedAt: session.tokenCreatedAt,
        tokenExpiresAt: session.tokenExpiresAt,
        createdAt: session.createdAt,
        updatedAt: session.updatedAt,
        ...extraData,
    };
};
