import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Applications } from "./resources/applications.js";
import { EngineVersions } from "./resources/engine-versions.js";
import { Environments } from "./resources/environments.js";
import { Operations } from "./resources/operations.js";
import { SignedBiUrl } from "./resources/signed-bi-url.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWSMainframeModernization. 23 operation(s).
 */
export class AmazonMainframeModernizationClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #applications?: Applications;
  #engineVersions?: EngineVersions;
  #environments?: Environments;
  #operations?: Operations;
  #signedBiUrl?: SignedBiUrl;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_MAINFRAME_MODERNIZATION_LOG"),
      defaultHeaders: [
        {
          name: "User-Agent",
          value: "AmazonMainframeModernizationClient/0.1.0 TypeScript",
          schema: s.string(),
        },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get applications(): Applications {
    return (this.#applications ??= new Applications(this.#rawClient, this.#servers, this.#auth));
  }

  get engineVersions(): EngineVersions {
    return (this.#engineVersions ??= new EngineVersions(this.#rawClient, this.#servers, this.#auth));
  }

  get environments(): Environments {
    return (this.#environments ??= new Environments(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get signedBiUrl(): SignedBiUrl {
    return (this.#signedBiUrl ??= new SignedBiUrl(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
