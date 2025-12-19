## Error handling best practices

- **User-Friendly Messages**: Provide clear, actionable error messages to users without exposing technical details or security information
- **Fail Fast and Explicitly**: Validate input and check preconditions early; fail with clear error messages rather than allowing invalid state
- **Specific Exception Types**: Use specific exception/error types rather than generic ones to enable targeted handling
- **Centralized Error Handling**: Handle errors at appropriate boundaries (controllers, API layers) rather than scattering try-catch blocks everywhere
- **Graceful Degradation**: Design systems to degrade gracefully when non-critical services fail rather than breaking entirely
- **Retry Strategies**: Implement exponential backoff for transient failures in external service calls
- **Clean Up Resources**: Always clean up resources (file handles, connections) in finally blocks or equivalent mechanisms
- **Log at the Right Level**: Log unexpected errors with enough context (correlation IDs, key parameters) using appropriate log levels, but never log secrets or sensitive personal data.
- **Avoid Swallowing Errors**: Do not use empty catch/except blocks. Either handle the error meaningfully, transform and rethrow it, or let it propagate to a centralized handler.
- **Distinguish User vs. System Errors**: Clearly separate user-facing validation/business errors from internal system errors, and map them to different response formats/status codes where appropriate.
