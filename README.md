
Proposed improvements for performance and UX:

- Unit tests and e2e tests with reloaded mocks (Since POTD data don't change except going forward in time, one can reasonably get a sufficient list from the past and mock "today's" date in a testing environment)
- Adding a date picket to the date navigation component
  - This adds the complexity to caching and preloading if trying to jump forward in time from a past date outside of prefetched data ranges
- Loading (and preloading) non-hd images but selecting the image will open a view with the high quality image
  - Provides both better image loading performance on navigation and quality images for those that want a closer look at the expense of a slightly poorer UX
- Locally persistence of results (ex: local storage)
  - Past POTD rarely changes so information can be persisted and refetched from the persistence store first rather than a server round trip
- Added support for video media types with reaonsable video preloading for smoother playback
- Page routing on each navigation allowing favorite POTD to be bookmarked
- Expansion on image loading skeleton
  - The skeleton is sized to width of height of the image when loaded to avoid any content flickering and rearranging
- Error handling in the event of image/video request failure
  - Show an appropriate message at the same scale as the image to also avoid any content flickering and rearranging
- Error handling in the event the API request failure
  - Display appropriate messaging of the failure while allowing the user to either retry to navigate to another POTD
- Proper cache-control and invalidations
  - Set appropriate cache-control headers for network requests to fetch from internal cache rather than NASA endpoint
  - Set reasonable invalidation limits as well as automatic invalidation on image load failures
