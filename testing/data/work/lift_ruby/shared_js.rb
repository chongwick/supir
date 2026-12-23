SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
SEQ_EVALUATORS = %w[class_eval class_exec eval instance_eval instance_exec module_eval module_exec].freeze
SEQ_PUBLIC = %w[
    class dup equal? freeze frozen? inspect instance_variable_defined? instance_variables is_a? itself methods
    nil? object_id respond_to? tap to_s
].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
SEQ_METHOD = Kernel.instance_method(:method)
SEQ_ALIASES = {
    "getMessage" => "message", "toString" => "to_s", "__toString" => "to_s", "forEach" => "each",
    "indexOf" => "index", "lastIndexOf" => "rindex", "toUpperCase" => "upcase", "toLowerCase" => "downcase",
    "charAt" => "slice", "charCodeAt" => "getbyte", "includes" => "include?", "has" => "include?",
    "hasOwnProperty" => "key?", "some" => "any?", "every" => "all?", "findIndex" => "index",
    "trim" => "strip", "test" => "match?", "exec" => "match", "startsWith" => "start_with?",
    "endsWith" => "end_with?", "substring" => "slice", "replaceAll" => "gsub", "add" => "push",
    "get" => "fetch", "set" => "store", "toFixed" => "round", "valueOf" => "itself", "flatMap" => "flat_map",
    "__invoke" => "call", "ceil" => "ceil", "random" => "rand"
}.freeze
SEQ_BLOCK_METHODS = %w[each any? all? index rindex flat_map map filter find reduce sort select sort_by].freeze
def __const(name)
    path = name.to_s.delete_prefix("\\").gsub("\\", "::")
    path.split("::").any? { |part| SEQ_DENIED.include?(part) } ? nil : Object.const_get(path)
rescue NameError, LoadError
    nil
end
def __reach(object, name)
    return nil if SEQ_EVALUATORS.include?(name) || !object.respond_to?(name)
    found = SEQ_METHOD.bind_call(object, name)
    return found if SEQ_PUBLIC.include?(name)
    return nil if [Kernel, BasicObject, Object].include?(found.owner)
    Kernel.method_defined?(name) && !__own?(found.source_location) ? nil : found
rescue TypeError, NameError
    nil
end
def __own?(place)
    !place.nil? && (place[0] == __FILE__ || place[0].start_with?("(eval"))
end
def __apply(found, args, named, block)
    if found.arity >= 0 && args.size != found.arity && named.empty?
        args = args.first(found.arity) + [nil] * [found.arity - args.size, 0].max
    end
    if block || __own?(found.source_location) || found.name == :new || Proc === found.receiver || Method === found.receiver
        return found.call(*args, **named, &block)
    end
    begin
        found.call(*args, **named)
    rescue *SEQ_TOLERATED
        return nil if args.empty? || !args.last.nil?
        args = args.reverse.drop_while(&:nil?).reverse
        retry
    end
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop(object, name)
    case object
    when nil then return nil
    when Hash
        return object[name] if object.key?(name)
        return object[name.to_sym] if String === name && object.key?(name.to_sym)
    when Array
        return object[name] if Integer === name
        return object[name.to_i] if String === name && name.match?(/\A[0-9]{1,9}\z/)
    when Module
        return __const("#{object}::#{name}") if String === name && name.match?(/\A[A-Z]\w*\z/) && object.const_defined?(name)
    end
    ivar = :"@#{__clean(name)}"
    return object.instance_variable_get(ivar) if object.instance_variable_defined?(ivar)
    found = __reach(object, name.to_s)
    return found if found.nil?
    found.arity.between?(-1, 0) ? __apply(found, [], {}, nil) : found
end
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
def __foreign_send(object, name, *args, **named, &block)
    found = __reach(object, name)
    if found.nil? && SEQ_ALIASES.key?(name)
        name = SEQ_ALIASES[name]
        found = __reach(object, name)
    end
    if block.nil? && (Proc === args.last || Method === args.last) && SEQ_BLOCK_METHODS.include?(name)
        block = args.pop.to_proc
    end
    return __apply(found, args, named, block) if found
    return __foreign_send(args[0], name, *args.drop(1)) if Math == object && Numeric === args[0]
    __invoke(__prop(object, name), *args, **named, &block)
end
v3 = __foreign_send("x", "Array", "y")
v5 = (v3 == nil)
puts(v5)
v9 = __foreign_send("x", "Complex", "y")
v11 = (v9 == nil)
puts(v11)
v15 = __foreign_send("x", "Float", "y")
v17 = (v15 == nil)
puts(v17)
v21 = __foreign_send("x", "Hash", "y")
v23 = (v21 == nil)
puts(v23)
v27 = __foreign_send("x", "Integer", "y")
v29 = (v27 == nil)
puts(v29)
v33 = __foreign_send("x", "Rational", "y")
v35 = (v33 == nil)
puts(v35)
v39 = __foreign_send("x", "String", "y")
v41 = (v39 == nil)
puts(v41)
v45 = __foreign_send("x", "abort", "y")
v47 = (v45 == nil)
puts(v47)
v51 = __foreign_send("x", "at_exit", "y")
v53 = (v51 == nil)
puts(v53)
v57 = __foreign_send("x", "autoload", "y")
v59 = (v57 == nil)
puts(v59)
v63 = __foreign_send("x", "autoload_relative", "y")
v65 = (v63 == nil)
puts(v65)
v69 = __foreign_send("x", "binding", "y")
v71 = (v69 == nil)
puts(v71)
v75 = __foreign_send("x", "caller", "y")
v77 = (v75 == nil)
puts(v77)
v81 = __foreign_send("x", "caller_locations", "y")
v83 = (v81 == nil)
puts(v83)
v87 = __foreign_send("x", "catch", "y")
v89 = (v87 == nil)
puts(v89)
v93 = __foreign_send("x", "clone", "y")
v95 = (v93 == nil)
puts(v95)
v99 = __foreign_send("x", "define_singleton_method", "y")
v101 = (v99 == nil)
puts(v101)
v105 = __foreign_send("x", "display", "y")
v107 = (v105 == nil)
puts(v107)
v111 = __foreign_send("x", "enum_for", "y")
v113 = (v111 == nil)
puts(v113)
v117 = __foreign_send("x", "eval", "y")
v119 = (v117 == nil)
puts(v119)
v123 = __foreign_send("x", "exec", "y")
v125 = (v123 == nil)
puts(v125)
v129 = __foreign_send("x", "exit", "y")
v131 = (v129 == nil)
puts(v131)
v135 = __foreign_send("x", "extend", "y")
v137 = (v135 == nil)
puts(v137)
v141 = __foreign_send("x", "fail", "y")
v143 = (v141 == nil)
puts(v143)
v147 = __foreign_send("x", "fork", "y")
v149 = (v147 == nil)
puts(v149)
v153 = __foreign_send("x", "format", "y")
v155 = (v153 == nil)
puts(v155)
v159 = __foreign_send("x", "gem", "y")
v161 = (v159 == nil)
puts(v161)
v165 = __foreign_send("x", "gets", "y")
v167 = (v165 == nil)
puts(v167)
v171 = __foreign_send("x", "global_variables", "y")
v173 = (v171 == nil)
puts(v173)
v177 = __foreign_send("x", "hash", "y")
v179 = (v177 == nil)
puts(v179)
v183 = __foreign_send("x", "instance_eval", "y")
v185 = (v183 == nil)
puts(v185)
v189 = __foreign_send("x", "instance_exec", "y")
v191 = (v189 == nil)
puts(v191)
v195 = __foreign_send("x", "instance_variable_get", "y")
v197 = (v195 == nil)
puts(v197)
v201 = __foreign_send("x", "instance_variable_set", "y")
v203 = (v201 == nil)
puts(v203)
v207 = __foreign_send("x", "lambda", "y")
v209 = (v207 == nil)
puts(v209)
v213 = __foreign_send("x", "load", "y")
v215 = (v213 == nil)
puts(v215)
v219 = __foreign_send("x", "local_variables", "y")
v221 = (v219 == nil)
puts(v221)
v225 = __foreign_send("x", "loop", "y")
v227 = (v225 == nil)
puts(v227)
v231 = __foreign_send("x", "method", "y")
v233 = (v231 == nil)
puts(v233)
v237 = __foreign_send("x", "open", "y")
v239 = (v237 == nil)
puts(v239)
v243 = __foreign_send("x", "p", "y")
v245 = (v243 == nil)
puts(v245)
v249 = __foreign_send("x", "pp", "y")
v251 = (v249 == nil)
puts(v251)
v255 = __foreign_send("x", "print", "y")
v257 = (v255 == nil)
puts(v257)
v261 = __foreign_send("x", "printf", "y")
v263 = (v261 == nil)
puts(v263)
v267 = __foreign_send("x", "private_methods", "y")
v269 = (v267 == nil)
puts(v269)
v273 = __foreign_send("x", "proc", "y")
v275 = (v273 == nil)
puts(v275)
v279 = __foreign_send("x", "protected_methods", "y")
v281 = (v279 == nil)
puts(v281)
v285 = __foreign_send("x", "public_method", "y")
v287 = (v285 == nil)
puts(v287)
v291 = __foreign_send("x", "public_methods", "y")
v293 = (v291 == nil)
puts(v293)
v297 = __foreign_send("x", "public_send", "y")
v299 = (v297 == nil)
puts(v299)
v303 = __foreign_send("x", "putc", "y")
v305 = (v303 == nil)
puts(v305)
v309 = __foreign_send("x", "puts", "y")
v311 = (v309 == nil)
puts(v311)
v315 = __foreign_send("x", "raise", "y")
v317 = (v315 == nil)
puts(v317)
v321 = __foreign_send("x", "rand", "y")
v323 = (v321 == nil)
puts(v323)
v327 = __foreign_send("x", "readline", "y")
v329 = (v327 == nil)
puts(v329)
v333 = __foreign_send("x", "readlines", "y")
v335 = (v333 == nil)
puts(v335)
v339 = __foreign_send("x", "remove_instance_variable", "y")
v341 = (v339 == nil)
puts(v341)
v345 = __foreign_send("x", "require", "y")
v347 = (v345 == nil)
puts(v347)
v351 = __foreign_send("x", "require_relative", "y")
v353 = (v351 == nil)
puts(v353)
v357 = __foreign_send("x", "select", "y")
v359 = (v357 == nil)
puts(v359)
v363 = __foreign_send("x", "send", "y")
v365 = (v363 == nil)
puts(v365)
v369 = __foreign_send("x", "set_trace_func", "y")
v371 = (v369 == nil)
puts(v371)
v375 = __foreign_send("x", "singleton_class", "y")
v377 = (v375 == nil)
puts(v377)
v381 = __foreign_send("x", "singleton_method", "y")
v383 = (v381 == nil)
puts(v383)
v387 = __foreign_send("x", "singleton_methods", "y")
v389 = (v387 == nil)
puts(v389)
v393 = __foreign_send("x", "sleep", "y")
v395 = (v393 == nil)
puts(v395)
v399 = __foreign_send("x", "spawn", "y")
v401 = (v399 == nil)
puts(v401)
v405 = __foreign_send("x", "sprintf", "y")
v407 = (v405 == nil)
puts(v407)
v411 = __foreign_send("x", "srand", "y")
v413 = (v411 == nil)
puts(v413)
v417 = __foreign_send("x", "syscall", "y")
v419 = (v417 == nil)
puts(v419)
v423 = __foreign_send("x", "system", "y")
v425 = (v423 == nil)
puts(v425)
v429 = __foreign_send("x", "then", "y")
v431 = (v429 == nil)
puts(v431)
v435 = __foreign_send("x", "throw", "y")
v437 = (v435 == nil)
puts(v437)
v441 = __foreign_send("x", "to_enum", "y")
v443 = (v441 == nil)
puts(v443)
v447 = __foreign_send("x", "trace_var", "y")
v449 = (v447 == nil)
puts(v449)
v453 = __foreign_send("x", "trap", "y")
v455 = (v453 == nil)
puts(v455)
v459 = __foreign_send("x", "untrace_var", "y")
v461 = (v459 == nil)
puts(v461)
v465 = __foreign_send("x", "warn", "y")
v467 = (v465 == nil)
puts(v467)
v471 = __foreign_send("x", "yield_self", "y")
v473 = (v471 == nil)
puts(v473)
