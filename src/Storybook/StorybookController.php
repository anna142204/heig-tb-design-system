<?php

declare(strict_types=1);

namespace App\Storybook;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class StorybookController extends AbstractController
{
    private const STORYBOOK_INTERNAL_PARAMS = ['measureEnabled', 'backgrounds', 'outline', 'viewport'];

    #[Route('/_/storybook/{template}', name: 'storybook_render')]
    public function preview(string $template, Request $request): Response
    {
        $props = array_filter($request->query->all(), static fn (string $v) => 'null' !== $v && 'false' !== $v);
        $twigCode = $this->generateTwigCode($template, $props);

        $response = $this->render('ds/_preview.html.twig', [
            'template' => sprintf('ds/%s/%s.html.twig', $template, $template),
            'props' => $props,
            'twigCode' => $twigCode,
        ]);

        $origin = $request->headers->get('Origin', '');
        if (str_starts_with($origin, 'http://localhost:')) {
            $response->headers->set('Access-Control-Allow-Origin', $origin);
        }

        return $response;
    }

    private function generateTwigCode(string $template, array $props): string
    {
        $skipKeys = [...self::STORYBOOK_INTERNAL_PARAMS, 'label', '_view', '_snippet'];
        $falsyValues = ['false', '0', '', 'null'];

        $attrs = [];
        foreach ($props as $key => $value) {
            if (in_array($key, $skipKeys, true)) {
                continue;
            }
            if (in_array($value, $falsyValues, true)) {
                continue;
            }
            $attrs[] = sprintf('%s="%s"', $key, htmlspecialchars($value));
        }

        $attrsStr = $attrs ? ' '.implode(' ', $attrs) : '';
        $label = $props['label'] ?? 'Libellé';

        return sprintf("<twig:Ds:%s%s>\n  %s\n</twig:Ds:%s>", $template, $attrsStr, $label, $template);
    }
}
