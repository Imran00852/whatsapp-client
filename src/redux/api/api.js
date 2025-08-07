import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";
import { server } from "../../constants/constants";

const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${server}`,
  }),
  tagTypes: ["Chats"],
  endpoints: (builder) => ({
    getAllChats: builder.query({
      query: () => ({
        url: "/chats",
      }),
      providesTags: ["Chats"],
    }),
    getChatByWaId: builder.query({
      query: (wa_id) => ({
        url: `/chats/${wa_id}`,
      }),
      providesTags: ["Chats"],
    }),
    sendMessage: builder.mutation({
      query: ({ wa_id, text, name }) => ({
        url: "/send",
        method: "POST",
        body: { wa_id, text, name },
      }),
      invalidatesTags: ["Chats"],
    }),
  }),
});

export default api;
export const {
  useGetAllChatsQuery,
  useGetChatByWaIdQuery,
  useSendMessageMutation,
} = api;
