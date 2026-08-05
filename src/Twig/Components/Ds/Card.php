<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Card',
    template: 'ds/Card/Card.html.twig',
)]
final class Card
{
    public string $type = 'filled';
    public ?string $headline = null;
    public ?string $subhead = null;
    public bool $showFooter = false;
}
