<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Modal',
    template: 'ds/Modal/Modal.html.twig',
)]
final class Modal
{
    public string $prefix = '';
    public string $title = '';
    public string $width = 'tw:max-w-2xl';
    public bool $header = true;
    public bool $closeButton = false;
    public ?string $identifier = null;
    public bool $turboFormRedirect = true;
    public string $turboFrameReload = '';
    public string $submitButton = 'Valider';
}
