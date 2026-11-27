interface ErrorBannerProps {
  message: string;
  onDismiss: () => void;
}

export const ErrorBanner = ({ message, onDismiss }: ErrorBannerProps) => (
  <div className="error-banner" role="alert">
    <span className="error-symbol">!</span>
    <span>{message}</span>
    <button type="button" aria-label="Cerrar aviso" onClick={onDismiss}>×</button>
  </div>
);
