from app.review_schedule import next_interval_days


def test_again_returns_to_one_day_and_good_doubles():
    assert next_interval_days(8, remembered=False) == 1
    assert next_interval_days(1, remembered=True) == 2
    assert next_interval_days(2, remembered=True) == 4
    assert next_interval_days(0, remembered=True) == 2
