import { Button, Card, Spinner } from 'react-bootstrap';
import { StrategyVideo } from '../components/recovery_strategies_media';
import { StrategyMetrics } from '../components/recovery_strategies_metrics';
import { mediaUrl } from '../api/recovery_strategies_http';
import { recoveryStrategiesUiActions, recoveryStrategiesRefreshFeed } from '../store/recovery_strategies_store';
import { useRecoveryStrategiesDispatch, useRecoveryStrategiesSelector } from '../store/recovery_strategies_hooks';

export function FeedPage({ onLike }: { onLike: (id: number, liked: 0 | 1) => void }) {
    const dispatch = useRecoveryStrategiesDispatch();
    const { feedItems: items, feedSource: source, feedLoading: loading, busy, feedBatch } = useRecoveryStrategiesSelector(state => state.recoveryStrategiesData);
    const { feedIndex } = useRecoveryStrategiesSelector(state => state.recoveryStrategiesUI);
    const authenticated = useRecoveryStrategiesSelector(state => state.recoveryStrategiesAuth.authenticated);
    const index = Math.min(feedIndex, Math.max(0, items.length - 1));
    const strategy = items[index];
    const canLike = authenticated && source === 'backend';

    function nextCard() {
        if (index + 1 < items.length) {
            dispatch(recoveryStrategiesUiActions.setFeedIndex(index + 1));
        } else if (source === 'backend' && feedBatch) {
            void dispatch(recoveryStrategiesRefreshFeed(true));
        } else {
            dispatch(recoveryStrategiesUiActions.setFeedIndex(0));
        }
    }

    return (
        <main className="page-content feed-page container">
            <div className="feed-head">
                <h1 className="page-heading">Лента стратегий</h1>
                <span className="text-secondary">{items.length ? index + 1 : 0} / {items.length}</span>
            </div>
            <p className="text-secondary small">
                {source === 'mock' ? 'Гостевой режим · mock' : `Режим веб-сервиса · набор ${feedBatch}`} {loading && <Spinner size="sm" />}
            </p>
            {!strategy ? <p>Стратегий пока нет.</p> : (
                <Card className="feed-card">
                    <StrategyVideo key={strategy.id} src={mediaUrl(strategy.video_url)} poster={mediaUrl(strategy.image_url)} />
                    <Card.Body>
                        <h2>{strategy.title}</h2>
                        <p>{strategy.short_description}</p>
                        <StrategyMetrics strategy={strategy} canLike={canLike} disabled={busy || loading} onLike={onLike} />
                        <Button variant="info" disabled={busy || loading || items.length === 0} onClick={nextCard}>
                            Следующая →
                        </Button>
                    </Card.Body>
                </Card>
            )}
        </main>
    );
}
