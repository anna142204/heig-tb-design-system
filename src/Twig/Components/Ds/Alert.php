<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Alert',
    template: 'ds/Alert/Alert.html.twig',
)]
final class Alert
{
    /**
     * @var 'default'|'banner'
     */
    public string $variant = 'default';

    /**
     * @var 'info'|'brand'|'success'|'warning'|'danger'|'neutral'
     */
    public string $color = 'info';
    public ?string $icon = null;
    public ?string $title = null;
    public string $label = 'Message d\'alerte';
    public bool $dismissible = false;
}
