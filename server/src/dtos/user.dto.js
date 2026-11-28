// DTO (Data Transfer Object): A reusable function for formatting and cleaning the secure user data returned by the API.
export const formatUserDTO = (user, extraData = {}) => {
    if (!user) return null;
    return {
        id: user._id,
        username: user.username,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        ...extraData,
    };
};
