SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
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
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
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
def __foreign_static(cls, name, ...)
    found = __const(cls)
    found.nil? ? nil : __foreign_send(found, name, ...)
end
def __foreign_new(cls, *args, **named, &block)
    cls = __const(cls) if String === cls
    if Class === cls && cls.respond_to?(:new)
        return cls.new(*args, **named, &block) if __own?(cls.instance_method(:initialize).source_location)
        return args if cls == Array && args.size > 1
        args = args.first(1) if cls <= Exception
        if block.nil? && [Proc, Fiber, Enumerator].include?(cls) && (Proc === args.last || Method === args.last)
            block = args.pop.to_proc
        end
        begin
            return cls.new(*args, **named, &block)
        rescue *SEQ_TOLERATED
            return Object.new
        end
    end
    __invoke(cls, *args, **named, &block)
    Object.new
end
v90 = __foreign_new("File", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker", "w")
begin
    v92 = __foreign("abort")
rescue StandardError, SystemStackError
    v94 = 0
end
begin
    v96 = __foreign_send("rm", "abort")
rescue StandardError, SystemStackError
    v98 = 0
end
begin
    v100 = __foreign_send(nil, "abort")
rescue StandardError, SystemStackError
    v102 = 0
end
begin
    v104 = __foreign_send(1, "abort")
rescue StandardError, SystemStackError
    v106 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v108 = __foreign_send(v7, "abort")
rescue StandardError, SystemStackError
    v110 = 0
end
begin
    v8 = self
    v112 = __foreign_send(self, "abort")
rescue StandardError, SystemStackError
    v114 = 0
end
begin
    v9 = __const("Kernel")
    v116 = __foreign_send(v9, "abort")
rescue StandardError, SystemStackError
    v118 = 0
end
begin
    v10 = __const("Process")
    v120 = __foreign_send(v10, "abort")
rescue StandardError, SystemStackError
    v122 = 0
end
begin
    v11 = __const("File")
    v124 = __foreign_send(v11, "abort")
rescue StandardError, SystemStackError
    v126 = 0
end
begin
    v12 = __const("IO")
    v128 = __foreign_send(v12, "abort")
rescue StandardError, SystemStackError
    v130 = 0
end
begin
    v13 = Object
    v132 = __foreign_send(v13, "abort")
rescue StandardError, SystemStackError
    v134 = 0
end
begin
    v14 = __const("Object::File")
    v136 = __foreign_send(v14, "abort")
rescue StandardError, SystemStackError
    v138 = 0
end
begin
    v140 = __foreign_static("Kernel", "abort")
rescue StandardError, SystemStackError
    v142 = 0
end
begin
    v144 = __foreign_static("Process", "abort")
rescue StandardError, SystemStackError
    v146 = 0
end
begin
    v148 = __foreign_static("File", "abort")
rescue StandardError, SystemStackError
    v150 = 0
end
begin
    v152 = __foreign_static("IO", "abort")
rescue StandardError, SystemStackError
    v154 = 0
end
begin
    v156 = __foreign_static("Dir", "abort")
rescue StandardError, SystemStackError
    v158 = 0
end
begin
    v160 = __foreign_static("Object", "abort")
rescue StandardError, SystemStackError
    v162 = 0
end
begin
    v164 = __foreign_static("Object\\File", "abort")
rescue StandardError, SystemStackError
    v166 = 0
end
begin
    v168 = __foreign("abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v170 = 0
end
begin
    v172 = __foreign_send("rm", "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v174 = 0
end
begin
    v176 = __foreign_send(nil, "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v178 = 0
end
begin
    v180 = __foreign_send(1, "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v182 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v184 = __foreign_send(v7, "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v186 = 0
end
begin
    v8 = self
    v188 = __foreign_send(self, "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v190 = 0
end
begin
    v9 = __const("Kernel")
    v192 = __foreign_send(v9, "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v194 = 0
end
begin
    v10 = __const("Process")
    v196 = __foreign_send(v10, "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v198 = 0
end
begin
    v11 = __const("File")
    v200 = __foreign_send(v11, "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v202 = 0
end
begin
    v12 = __const("IO")
    v204 = __foreign_send(v12, "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v206 = 0
end
begin
    v13 = Object
    v208 = __foreign_send(v13, "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v210 = 0
end
begin
    v14 = __const("Object::File")
    v212 = __foreign_send(v14, "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v214 = 0
end
begin
    v216 = __foreign_static("Kernel", "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v218 = 0
end
begin
    v220 = __foreign_static("Process", "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v222 = 0
end
begin
    v224 = __foreign_static("File", "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v226 = 0
end
begin
    v228 = __foreign_static("IO", "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v230 = 0
end
begin
    v232 = __foreign_static("Dir", "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v234 = 0
end
begin
    v236 = __foreign_static("Object", "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v238 = 0
end
begin
    v240 = __foreign_static("Object\\File", "abort", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v242 = 0
end
begin
    v244 = __foreign("abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v246 = 0
end
begin
    v248 = __foreign_send("rm", "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v250 = 0
end
begin
    v252 = __foreign_send(nil, "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v254 = 0
end
begin
    v256 = __foreign_send(1, "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v258 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v260 = __foreign_send(v7, "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v262 = 0
end
begin
    v8 = self
    v264 = __foreign_send(self, "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v266 = 0
end
begin
    v9 = __const("Kernel")
    v268 = __foreign_send(v9, "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v270 = 0
end
begin
    v10 = __const("Process")
    v272 = __foreign_send(v10, "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v274 = 0
end
begin
    v11 = __const("File")
    v276 = __foreign_send(v11, "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v278 = 0
end
begin
    v12 = __const("IO")
    v280 = __foreign_send(v12, "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v282 = 0
end
begin
    v13 = Object
    v284 = __foreign_send(v13, "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v286 = 0
end
begin
    v14 = __const("Object::File")
    v288 = __foreign_send(v14, "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v290 = 0
end
begin
    v292 = __foreign_static("Kernel", "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v294 = 0
end
begin
    v296 = __foreign_static("Process", "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v298 = 0
end
begin
    v300 = __foreign_static("File", "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v302 = 0
end
begin
    v304 = __foreign_static("IO", "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v306 = 0
end
begin
    v308 = __foreign_static("Dir", "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v310 = 0
end
begin
    v312 = __foreign_static("Object", "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v314 = 0
end
begin
    v316 = __foreign_static("Object\\File", "abort", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v318 = 0
end
begin
    v320 = __foreign("abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v322 = 0
end
begin
    v324 = __foreign_send("rm", "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v326 = 0
end
begin
    v328 = __foreign_send(nil, "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v330 = 0
end
begin
    v332 = __foreign_send(1, "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v334 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v336 = __foreign_send(v7, "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v338 = 0
end
begin
    v8 = self
    v340 = __foreign_send(self, "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v342 = 0
end
begin
    v9 = __const("Kernel")
    v344 = __foreign_send(v9, "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v346 = 0
end
begin
    v10 = __const("Process")
    v348 = __foreign_send(v10, "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v350 = 0
end
begin
    v11 = __const("File")
    v352 = __foreign_send(v11, "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v354 = 0
end
begin
    v12 = __const("IO")
    v356 = __foreign_send(v12, "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v358 = 0
end
begin
    v13 = Object
    v360 = __foreign_send(v13, "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v362 = 0
end
begin
    v14 = __const("Object::File")
    v364 = __foreign_send(v14, "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v366 = 0
end
begin
    v368 = __foreign_static("Kernel", "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v370 = 0
end
begin
    v372 = __foreign_static("Process", "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v374 = 0
end
begin
    v376 = __foreign_static("File", "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v378 = 0
end
begin
    v380 = __foreign_static("IO", "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v382 = 0
end
begin
    v384 = __foreign_static("Dir", "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v386 = 0
end
begin
    v388 = __foreign_static("Object", "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v390 = 0
end
begin
    v392 = __foreign_static("Object\\File", "abort", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v394 = 0
end
begin
    v396 = __foreign("abort", "TERM", 1)
rescue StandardError, SystemStackError
    v398 = 0
end
begin
    v400 = __foreign_send("rm", "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v402 = 0
end
begin
    v404 = __foreign_send(nil, "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v406 = 0
end
begin
    v408 = __foreign_send(1, "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v410 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v412 = __foreign_send(v7, "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v414 = 0
end
begin
    v8 = self
    v416 = __foreign_send(self, "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v418 = 0
end
begin
    v9 = __const("Kernel")
    v420 = __foreign_send(v9, "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v422 = 0
end
begin
    v10 = __const("Process")
    v424 = __foreign_send(v10, "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v426 = 0
end
begin
    v11 = __const("File")
    v428 = __foreign_send(v11, "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v430 = 0
end
begin
    v12 = __const("IO")
    v432 = __foreign_send(v12, "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v434 = 0
end
begin
    v13 = Object
    v436 = __foreign_send(v13, "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v438 = 0
end
begin
    v14 = __const("Object::File")
    v440 = __foreign_send(v14, "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v442 = 0
end
begin
    v444 = __foreign_static("Kernel", "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v446 = 0
end
begin
    v448 = __foreign_static("Process", "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v450 = 0
end
begin
    v452 = __foreign_static("File", "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v454 = 0
end
begin
    v456 = __foreign_static("IO", "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v458 = 0
end
begin
    v460 = __foreign_static("Dir", "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v462 = 0
end
begin
    v464 = __foreign_static("Object", "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v466 = 0
end
begin
    v468 = __foreign_static("Object\\File", "abort", "TERM", 1)
rescue StandardError, SystemStackError
    v470 = 0
end
begin
    v472 = __foreign("at_exit")
rescue StandardError, SystemStackError
    v474 = 0
end
begin
    v476 = __foreign_send("rm", "at_exit")
rescue StandardError, SystemStackError
    v478 = 0
end
begin
    v480 = __foreign_send(nil, "at_exit")
rescue StandardError, SystemStackError
    v482 = 0
end
begin
    v484 = __foreign_send(1, "at_exit")
rescue StandardError, SystemStackError
    v486 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v488 = __foreign_send(v7, "at_exit")
rescue StandardError, SystemStackError
    v490 = 0
end
begin
    v8 = self
    v492 = __foreign_send(self, "at_exit")
rescue StandardError, SystemStackError
    v494 = 0
end
begin
    v9 = __const("Kernel")
    v496 = __foreign_send(v9, "at_exit")
rescue StandardError, SystemStackError
    v498 = 0
end
begin
    v10 = __const("Process")
    v500 = __foreign_send(v10, "at_exit")
rescue StandardError, SystemStackError
    v502 = 0
end
begin
    v11 = __const("File")
    v504 = __foreign_send(v11, "at_exit")
rescue StandardError, SystemStackError
    v506 = 0
end
begin
    v12 = __const("IO")
    v508 = __foreign_send(v12, "at_exit")
rescue StandardError, SystemStackError
    v510 = 0
end
begin
    v13 = Object
    v512 = __foreign_send(v13, "at_exit")
rescue StandardError, SystemStackError
    v514 = 0
end
begin
    v14 = __const("Object::File")
    v516 = __foreign_send(v14, "at_exit")
rescue StandardError, SystemStackError
    v518 = 0
end
begin
    v520 = __foreign_static("Kernel", "at_exit")
rescue StandardError, SystemStackError
    v522 = 0
end
begin
    v524 = __foreign_static("Process", "at_exit")
rescue StandardError, SystemStackError
    v526 = 0
end
begin
    v528 = __foreign_static("File", "at_exit")
rescue StandardError, SystemStackError
    v530 = 0
end
begin
    v532 = __foreign_static("IO", "at_exit")
rescue StandardError, SystemStackError
    v534 = 0
end
begin
    v536 = __foreign_static("Dir", "at_exit")
rescue StandardError, SystemStackError
    v538 = 0
end
begin
    v540 = __foreign_static("Object", "at_exit")
rescue StandardError, SystemStackError
    v542 = 0
end
begin
    v544 = __foreign_static("Object\\File", "at_exit")
rescue StandardError, SystemStackError
    v546 = 0
end
begin
    v548 = __foreign("at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v550 = 0
end
begin
    v552 = __foreign_send("rm", "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v554 = 0
end
begin
    v556 = __foreign_send(nil, "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v558 = 0
end
begin
    v560 = __foreign_send(1, "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v562 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v564 = __foreign_send(v7, "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v566 = 0
end
begin
    v8 = self
    v568 = __foreign_send(self, "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v570 = 0
end
begin
    v9 = __const("Kernel")
    v572 = __foreign_send(v9, "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v574 = 0
end
begin
    v10 = __const("Process")
    v576 = __foreign_send(v10, "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v578 = 0
end
begin
    v11 = __const("File")
    v580 = __foreign_send(v11, "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v582 = 0
end
begin
    v12 = __const("IO")
    v584 = __foreign_send(v12, "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v586 = 0
end
begin
    v13 = Object
    v588 = __foreign_send(v13, "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v590 = 0
end
begin
    v14 = __const("Object::File")
    v592 = __foreign_send(v14, "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v594 = 0
end
begin
    v596 = __foreign_static("Kernel", "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v598 = 0
end
begin
    v600 = __foreign_static("Process", "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v602 = 0
end
begin
    v604 = __foreign_static("File", "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v606 = 0
end
begin
    v608 = __foreign_static("IO", "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v610 = 0
end
begin
    v612 = __foreign_static("Dir", "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v614 = 0
end
begin
    v616 = __foreign_static("Object", "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v618 = 0
end
begin
    v620 = __foreign_static("Object\\File", "at_exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v622 = 0
end
begin
    v624 = __foreign("at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v626 = 0
end
begin
    v628 = __foreign_send("rm", "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v630 = 0
end
begin
    v632 = __foreign_send(nil, "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v634 = 0
end
begin
    v636 = __foreign_send(1, "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v638 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v640 = __foreign_send(v7, "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v642 = 0
end
begin
    v8 = self
    v644 = __foreign_send(self, "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v646 = 0
end
begin
    v9 = __const("Kernel")
    v648 = __foreign_send(v9, "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v650 = 0
end
begin
    v10 = __const("Process")
    v652 = __foreign_send(v10, "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v654 = 0
end
begin
    v11 = __const("File")
    v656 = __foreign_send(v11, "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v658 = 0
end
begin
    v12 = __const("IO")
    v660 = __foreign_send(v12, "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v662 = 0
end
begin
    v13 = Object
    v664 = __foreign_send(v13, "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v666 = 0
end
begin
    v14 = __const("Object::File")
    v668 = __foreign_send(v14, "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v670 = 0
end
begin
    v672 = __foreign_static("Kernel", "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v674 = 0
end
begin
    v676 = __foreign_static("Process", "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v678 = 0
end
begin
    v680 = __foreign_static("File", "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v682 = 0
end
begin
    v684 = __foreign_static("IO", "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v686 = 0
end
begin
    v688 = __foreign_static("Dir", "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v690 = 0
end
begin
    v692 = __foreign_static("Object", "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v694 = 0
end
begin
    v696 = __foreign_static("Object\\File", "at_exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v698 = 0
end
begin
    v700 = __foreign("at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v702 = 0
end
begin
    v704 = __foreign_send("rm", "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v706 = 0
end
begin
    v708 = __foreign_send(nil, "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v710 = 0
end
begin
    v712 = __foreign_send(1, "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v714 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v716 = __foreign_send(v7, "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v718 = 0
end
begin
    v8 = self
    v720 = __foreign_send(self, "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v722 = 0
end
begin
    v9 = __const("Kernel")
    v724 = __foreign_send(v9, "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v726 = 0
end
begin
    v10 = __const("Process")
    v728 = __foreign_send(v10, "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v730 = 0
end
begin
    v11 = __const("File")
    v732 = __foreign_send(v11, "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v734 = 0
end
begin
    v12 = __const("IO")
    v736 = __foreign_send(v12, "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v738 = 0
end
begin
    v13 = Object
    v740 = __foreign_send(v13, "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v742 = 0
end
begin
    v14 = __const("Object::File")
    v744 = __foreign_send(v14, "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v746 = 0
end
begin
    v748 = __foreign_static("Kernel", "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v750 = 0
end
begin
    v752 = __foreign_static("Process", "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v754 = 0
end
begin
    v756 = __foreign_static("File", "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v758 = 0
end
begin
    v760 = __foreign_static("IO", "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v762 = 0
end
begin
    v764 = __foreign_static("Dir", "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v766 = 0
end
begin
    v768 = __foreign_static("Object", "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v770 = 0
end
begin
    v772 = __foreign_static("Object\\File", "at_exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v774 = 0
end
begin
    v776 = __foreign("at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v778 = 0
end
begin
    v780 = __foreign_send("rm", "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v782 = 0
end
begin
    v784 = __foreign_send(nil, "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v786 = 0
end
begin
    v788 = __foreign_send(1, "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v790 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v792 = __foreign_send(v7, "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v794 = 0
end
begin
    v8 = self
    v796 = __foreign_send(self, "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v798 = 0
end
begin
    v9 = __const("Kernel")
    v800 = __foreign_send(v9, "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v802 = 0
end
begin
    v10 = __const("Process")
    v804 = __foreign_send(v10, "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v806 = 0
end
begin
    v11 = __const("File")
    v808 = __foreign_send(v11, "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v810 = 0
end
begin
    v12 = __const("IO")
    v812 = __foreign_send(v12, "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v814 = 0
end
begin
    v13 = Object
    v816 = __foreign_send(v13, "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v818 = 0
end
begin
    v14 = __const("Object::File")
    v820 = __foreign_send(v14, "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v822 = 0
end
begin
    v824 = __foreign_static("Kernel", "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v826 = 0
end
begin
    v828 = __foreign_static("Process", "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v830 = 0
end
begin
    v832 = __foreign_static("File", "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v834 = 0
end
begin
    v836 = __foreign_static("IO", "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v838 = 0
end
begin
    v840 = __foreign_static("Dir", "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v842 = 0
end
begin
    v844 = __foreign_static("Object", "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v846 = 0
end
begin
    v848 = __foreign_static("Object\\File", "at_exit", "TERM", 1)
rescue StandardError, SystemStackError
    v850 = 0
end
begin
    v852 = __foreign("autoload")
rescue StandardError, SystemStackError
    v854 = 0
end
begin
    v856 = __foreign_send("rm", "autoload")
rescue StandardError, SystemStackError
    v858 = 0
end
begin
    v860 = __foreign_send(nil, "autoload")
rescue StandardError, SystemStackError
    v862 = 0
end
begin
    v864 = __foreign_send(1, "autoload")
rescue StandardError, SystemStackError
    v866 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v868 = __foreign_send(v7, "autoload")
rescue StandardError, SystemStackError
    v870 = 0
end
begin
    v8 = self
    v872 = __foreign_send(self, "autoload")
rescue StandardError, SystemStackError
    v874 = 0
end
begin
    v9 = __const("Kernel")
    v876 = __foreign_send(v9, "autoload")
rescue StandardError, SystemStackError
    v878 = 0
end
begin
    v10 = __const("Process")
    v880 = __foreign_send(v10, "autoload")
rescue StandardError, SystemStackError
    v882 = 0
end
begin
    v11 = __const("File")
    v884 = __foreign_send(v11, "autoload")
rescue StandardError, SystemStackError
    v886 = 0
end
begin
    v12 = __const("IO")
    v888 = __foreign_send(v12, "autoload")
rescue StandardError, SystemStackError
    v890 = 0
end
begin
    v13 = Object
    v892 = __foreign_send(v13, "autoload")
rescue StandardError, SystemStackError
    v894 = 0
end
begin
    v14 = __const("Object::File")
    v896 = __foreign_send(v14, "autoload")
rescue StandardError, SystemStackError
    v898 = 0
end
begin
    v900 = __foreign_static("Kernel", "autoload")
rescue StandardError, SystemStackError
    v902 = 0
end
begin
    v904 = __foreign_static("Process", "autoload")
rescue StandardError, SystemStackError
    v906 = 0
end
begin
    v908 = __foreign_static("File", "autoload")
rescue StandardError, SystemStackError
    v910 = 0
end
begin
    v912 = __foreign_static("IO", "autoload")
rescue StandardError, SystemStackError
    v914 = 0
end
begin
    v916 = __foreign_static("Dir", "autoload")
rescue StandardError, SystemStackError
    v918 = 0
end
begin
    v920 = __foreign_static("Object", "autoload")
rescue StandardError, SystemStackError
    v922 = 0
end
begin
    v924 = __foreign_static("Object\\File", "autoload")
rescue StandardError, SystemStackError
    v926 = 0
end
begin
    v928 = __foreign("autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v930 = 0
end
begin
    v932 = __foreign_send("rm", "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v934 = 0
end
begin
    v936 = __foreign_send(nil, "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v938 = 0
end
begin
    v940 = __foreign_send(1, "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v942 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v944 = __foreign_send(v7, "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v946 = 0
end
begin
    v8 = self
    v948 = __foreign_send(self, "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v950 = 0
end
begin
    v9 = __const("Kernel")
    v952 = __foreign_send(v9, "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v954 = 0
end
begin
    v10 = __const("Process")
    v956 = __foreign_send(v10, "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v958 = 0
end
begin
    v11 = __const("File")
    v960 = __foreign_send(v11, "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v962 = 0
end
begin
    v12 = __const("IO")
    v964 = __foreign_send(v12, "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v966 = 0
end
begin
    v13 = Object
    v968 = __foreign_send(v13, "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v970 = 0
end
begin
    v14 = __const("Object::File")
    v972 = __foreign_send(v14, "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v974 = 0
end
begin
    v976 = __foreign_static("Kernel", "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v978 = 0
end
begin
    v980 = __foreign_static("Process", "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v982 = 0
end
begin
    v984 = __foreign_static("File", "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v986 = 0
end
begin
    v988 = __foreign_static("IO", "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v990 = 0
end
begin
    v992 = __foreign_static("Dir", "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v994 = 0
end
begin
    v996 = __foreign_static("Object", "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v998 = 0
end
begin
    v1000 = __foreign_static("Object\\File", "autoload", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1002 = 0
end
begin
    v1004 = __foreign("autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1006 = 0
end
begin
    v1008 = __foreign_send("rm", "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1010 = 0
end
begin
    v1012 = __foreign_send(nil, "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1014 = 0
end
begin
    v1016 = __foreign_send(1, "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1018 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1020 = __foreign_send(v7, "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1022 = 0
end
begin
    v8 = self
    v1024 = __foreign_send(self, "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1026 = 0
end
begin
    v9 = __const("Kernel")
    v1028 = __foreign_send(v9, "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1030 = 0
end
begin
    v10 = __const("Process")
    v1032 = __foreign_send(v10, "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1034 = 0
end
begin
    v11 = __const("File")
    v1036 = __foreign_send(v11, "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1038 = 0
end
begin
    v12 = __const("IO")
    v1040 = __foreign_send(v12, "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1042 = 0
end
begin
    v13 = Object
    v1044 = __foreign_send(v13, "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1046 = 0
end
begin
    v14 = __const("Object::File")
    v1048 = __foreign_send(v14, "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1050 = 0
end
begin
    v1052 = __foreign_static("Kernel", "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1054 = 0
end
begin
    v1056 = __foreign_static("Process", "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1058 = 0
end
begin
    v1060 = __foreign_static("File", "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1062 = 0
end
begin
    v1064 = __foreign_static("IO", "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1066 = 0
end
begin
    v1068 = __foreign_static("Dir", "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1070 = 0
end
begin
    v1072 = __foreign_static("Object", "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1074 = 0
end
begin
    v1076 = __foreign_static("Object\\File", "autoload", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1078 = 0
end
begin
    v1080 = __foreign("autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1082 = 0
end
begin
    v1084 = __foreign_send("rm", "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1086 = 0
end
begin
    v1088 = __foreign_send(nil, "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1090 = 0
end
begin
    v1092 = __foreign_send(1, "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1094 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1096 = __foreign_send(v7, "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1098 = 0
end
begin
    v8 = self
    v1100 = __foreign_send(self, "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1102 = 0
end
begin
    v9 = __const("Kernel")
    v1104 = __foreign_send(v9, "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1106 = 0
end
begin
    v10 = __const("Process")
    v1108 = __foreign_send(v10, "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1110 = 0
end
begin
    v11 = __const("File")
    v1112 = __foreign_send(v11, "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1114 = 0
end
begin
    v12 = __const("IO")
    v1116 = __foreign_send(v12, "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1118 = 0
end
begin
    v13 = Object
    v1120 = __foreign_send(v13, "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1122 = 0
end
begin
    v14 = __const("Object::File")
    v1124 = __foreign_send(v14, "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1126 = 0
end
begin
    v1128 = __foreign_static("Kernel", "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1130 = 0
end
begin
    v1132 = __foreign_static("Process", "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1134 = 0
end
begin
    v1136 = __foreign_static("File", "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1138 = 0
end
begin
    v1140 = __foreign_static("IO", "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1142 = 0
end
begin
    v1144 = __foreign_static("Dir", "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1146 = 0
end
begin
    v1148 = __foreign_static("Object", "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1150 = 0
end
begin
    v1152 = __foreign_static("Object\\File", "autoload", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1154 = 0
end
begin
    v1156 = __foreign("autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1158 = 0
end
begin
    v1160 = __foreign_send("rm", "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1162 = 0
end
begin
    v1164 = __foreign_send(nil, "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1166 = 0
end
begin
    v1168 = __foreign_send(1, "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1170 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1172 = __foreign_send(v7, "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1174 = 0
end
begin
    v8 = self
    v1176 = __foreign_send(self, "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1178 = 0
end
begin
    v9 = __const("Kernel")
    v1180 = __foreign_send(v9, "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1182 = 0
end
begin
    v10 = __const("Process")
    v1184 = __foreign_send(v10, "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1186 = 0
end
begin
    v11 = __const("File")
    v1188 = __foreign_send(v11, "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1190 = 0
end
begin
    v12 = __const("IO")
    v1192 = __foreign_send(v12, "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1194 = 0
end
begin
    v13 = Object
    v1196 = __foreign_send(v13, "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1198 = 0
end
begin
    v14 = __const("Object::File")
    v1200 = __foreign_send(v14, "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1202 = 0
end
begin
    v1204 = __foreign_static("Kernel", "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1206 = 0
end
begin
    v1208 = __foreign_static("Process", "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1210 = 0
end
begin
    v1212 = __foreign_static("File", "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1214 = 0
end
begin
    v1216 = __foreign_static("IO", "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1218 = 0
end
begin
    v1220 = __foreign_static("Dir", "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1222 = 0
end
begin
    v1224 = __foreign_static("Object", "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1226 = 0
end
begin
    v1228 = __foreign_static("Object\\File", "autoload", "TERM", 1)
rescue StandardError, SystemStackError
    v1230 = 0
end
begin
    v1232 = __foreign("binding")
rescue StandardError, SystemStackError
    v1234 = 0
end
begin
    v1236 = __foreign_send("rm", "binding")
rescue StandardError, SystemStackError
    v1238 = 0
end
begin
    v1240 = __foreign_send(nil, "binding")
rescue StandardError, SystemStackError
    v1242 = 0
end
begin
    v1244 = __foreign_send(1, "binding")
rescue StandardError, SystemStackError
    v1246 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1248 = __foreign_send(v7, "binding")
rescue StandardError, SystemStackError
    v1250 = 0
end
begin
    v8 = self
    v1252 = __foreign_send(self, "binding")
rescue StandardError, SystemStackError
    v1254 = 0
end
begin
    v9 = __const("Kernel")
    v1256 = __foreign_send(v9, "binding")
rescue StandardError, SystemStackError
    v1258 = 0
end
begin
    v10 = __const("Process")
    v1260 = __foreign_send(v10, "binding")
rescue StandardError, SystemStackError
    v1262 = 0
end
begin
    v11 = __const("File")
    v1264 = __foreign_send(v11, "binding")
rescue StandardError, SystemStackError
    v1266 = 0
end
begin
    v12 = __const("IO")
    v1268 = __foreign_send(v12, "binding")
rescue StandardError, SystemStackError
    v1270 = 0
end
begin
    v13 = Object
    v1272 = __foreign_send(v13, "binding")
rescue StandardError, SystemStackError
    v1274 = 0
end
begin
    v14 = __const("Object::File")
    v1276 = __foreign_send(v14, "binding")
rescue StandardError, SystemStackError
    v1278 = 0
end
begin
    v1280 = __foreign_static("Kernel", "binding")
rescue StandardError, SystemStackError
    v1282 = 0
end
begin
    v1284 = __foreign_static("Process", "binding")
rescue StandardError, SystemStackError
    v1286 = 0
end
begin
    v1288 = __foreign_static("File", "binding")
rescue StandardError, SystemStackError
    v1290 = 0
end
begin
    v1292 = __foreign_static("IO", "binding")
rescue StandardError, SystemStackError
    v1294 = 0
end
begin
    v1296 = __foreign_static("Dir", "binding")
rescue StandardError, SystemStackError
    v1298 = 0
end
begin
    v1300 = __foreign_static("Object", "binding")
rescue StandardError, SystemStackError
    v1302 = 0
end
begin
    v1304 = __foreign_static("Object\\File", "binding")
rescue StandardError, SystemStackError
    v1306 = 0
end
begin
    v1308 = __foreign("binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1310 = 0
end
begin
    v1312 = __foreign_send("rm", "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1314 = 0
end
begin
    v1316 = __foreign_send(nil, "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1318 = 0
end
begin
    v1320 = __foreign_send(1, "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1322 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1324 = __foreign_send(v7, "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1326 = 0
end
begin
    v8 = self
    v1328 = __foreign_send(self, "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1330 = 0
end
begin
    v9 = __const("Kernel")
    v1332 = __foreign_send(v9, "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1334 = 0
end
begin
    v10 = __const("Process")
    v1336 = __foreign_send(v10, "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1338 = 0
end
begin
    v11 = __const("File")
    v1340 = __foreign_send(v11, "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1342 = 0
end
begin
    v12 = __const("IO")
    v1344 = __foreign_send(v12, "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1346 = 0
end
begin
    v13 = Object
    v1348 = __foreign_send(v13, "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1350 = 0
end
begin
    v14 = __const("Object::File")
    v1352 = __foreign_send(v14, "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1354 = 0
end
begin
    v1356 = __foreign_static("Kernel", "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1358 = 0
end
begin
    v1360 = __foreign_static("Process", "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1362 = 0
end
begin
    v1364 = __foreign_static("File", "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1366 = 0
end
begin
    v1368 = __foreign_static("IO", "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1370 = 0
end
begin
    v1372 = __foreign_static("Dir", "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1374 = 0
end
begin
    v1376 = __foreign_static("Object", "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1378 = 0
end
begin
    v1380 = __foreign_static("Object\\File", "binding", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1382 = 0
end
begin
    v1384 = __foreign("binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1386 = 0
end
begin
    v1388 = __foreign_send("rm", "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1390 = 0
end
begin
    v1392 = __foreign_send(nil, "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1394 = 0
end
begin
    v1396 = __foreign_send(1, "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1398 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1400 = __foreign_send(v7, "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1402 = 0
end
begin
    v8 = self
    v1404 = __foreign_send(self, "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1406 = 0
end
begin
    v9 = __const("Kernel")
    v1408 = __foreign_send(v9, "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1410 = 0
end
begin
    v10 = __const("Process")
    v1412 = __foreign_send(v10, "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1414 = 0
end
begin
    v11 = __const("File")
    v1416 = __foreign_send(v11, "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1418 = 0
end
begin
    v12 = __const("IO")
    v1420 = __foreign_send(v12, "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1422 = 0
end
begin
    v13 = Object
    v1424 = __foreign_send(v13, "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1426 = 0
end
begin
    v14 = __const("Object::File")
    v1428 = __foreign_send(v14, "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1430 = 0
end
begin
    v1432 = __foreign_static("Kernel", "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1434 = 0
end
begin
    v1436 = __foreign_static("Process", "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1438 = 0
end
begin
    v1440 = __foreign_static("File", "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1442 = 0
end
begin
    v1444 = __foreign_static("IO", "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1446 = 0
end
begin
    v1448 = __foreign_static("Dir", "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1450 = 0
end
begin
    v1452 = __foreign_static("Object", "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1454 = 0
end
begin
    v1456 = __foreign_static("Object\\File", "binding", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1458 = 0
end
begin
    v1460 = __foreign("binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1462 = 0
end
begin
    v1464 = __foreign_send("rm", "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1466 = 0
end
begin
    v1468 = __foreign_send(nil, "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1470 = 0
end
begin
    v1472 = __foreign_send(1, "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1474 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1476 = __foreign_send(v7, "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1478 = 0
end
begin
    v8 = self
    v1480 = __foreign_send(self, "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1482 = 0
end
begin
    v9 = __const("Kernel")
    v1484 = __foreign_send(v9, "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1486 = 0
end
begin
    v10 = __const("Process")
    v1488 = __foreign_send(v10, "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1490 = 0
end
begin
    v11 = __const("File")
    v1492 = __foreign_send(v11, "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1494 = 0
end
begin
    v12 = __const("IO")
    v1496 = __foreign_send(v12, "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1498 = 0
end
begin
    v13 = Object
    v1500 = __foreign_send(v13, "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1502 = 0
end
begin
    v14 = __const("Object::File")
    v1504 = __foreign_send(v14, "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1506 = 0
end
begin
    v1508 = __foreign_static("Kernel", "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1510 = 0
end
begin
    v1512 = __foreign_static("Process", "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1514 = 0
end
begin
    v1516 = __foreign_static("File", "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1518 = 0
end
begin
    v1520 = __foreign_static("IO", "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1522 = 0
end
begin
    v1524 = __foreign_static("Dir", "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1526 = 0
end
begin
    v1528 = __foreign_static("Object", "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1530 = 0
end
begin
    v1532 = __foreign_static("Object\\File", "binding", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1534 = 0
end
begin
    v1536 = __foreign("binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1538 = 0
end
begin
    v1540 = __foreign_send("rm", "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1542 = 0
end
begin
    v1544 = __foreign_send(nil, "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1546 = 0
end
begin
    v1548 = __foreign_send(1, "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1550 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1552 = __foreign_send(v7, "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1554 = 0
end
begin
    v8 = self
    v1556 = __foreign_send(self, "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1558 = 0
end
begin
    v9 = __const("Kernel")
    v1560 = __foreign_send(v9, "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1562 = 0
end
begin
    v10 = __const("Process")
    v1564 = __foreign_send(v10, "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1566 = 0
end
begin
    v11 = __const("File")
    v1568 = __foreign_send(v11, "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1570 = 0
end
begin
    v12 = __const("IO")
    v1572 = __foreign_send(v12, "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1574 = 0
end
begin
    v13 = Object
    v1576 = __foreign_send(v13, "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1578 = 0
end
begin
    v14 = __const("Object::File")
    v1580 = __foreign_send(v14, "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1582 = 0
end
begin
    v1584 = __foreign_static("Kernel", "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1586 = 0
end
begin
    v1588 = __foreign_static("Process", "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1590 = 0
end
begin
    v1592 = __foreign_static("File", "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1594 = 0
end
begin
    v1596 = __foreign_static("IO", "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1598 = 0
end
begin
    v1600 = __foreign_static("Dir", "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1602 = 0
end
begin
    v1604 = __foreign_static("Object", "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1606 = 0
end
begin
    v1608 = __foreign_static("Object\\File", "binding", "TERM", 1)
rescue StandardError, SystemStackError
    v1610 = 0
end
begin
    v1612 = __foreign("catch")
rescue StandardError, SystemStackError
    v1614 = 0
end
begin
    v1616 = __foreign_send("rm", "catch")
rescue StandardError, SystemStackError
    v1618 = 0
end
begin
    v1620 = __foreign_send(nil, "catch")
rescue StandardError, SystemStackError
    v1622 = 0
end
begin
    v1624 = __foreign_send(1, "catch")
rescue StandardError, SystemStackError
    v1626 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1628 = __foreign_send(v7, "catch")
rescue StandardError, SystemStackError
    v1630 = 0
end
begin
    v8 = self
    v1632 = __foreign_send(self, "catch")
rescue StandardError, SystemStackError
    v1634 = 0
end
begin
    v9 = __const("Kernel")
    v1636 = __foreign_send(v9, "catch")
rescue StandardError, SystemStackError
    v1638 = 0
end
begin
    v10 = __const("Process")
    v1640 = __foreign_send(v10, "catch")
rescue StandardError, SystemStackError
    v1642 = 0
end
begin
    v11 = __const("File")
    v1644 = __foreign_send(v11, "catch")
rescue StandardError, SystemStackError
    v1646 = 0
end
begin
    v12 = __const("IO")
    v1648 = __foreign_send(v12, "catch")
rescue StandardError, SystemStackError
    v1650 = 0
end
begin
    v13 = Object
    v1652 = __foreign_send(v13, "catch")
rescue StandardError, SystemStackError
    v1654 = 0
end
begin
    v14 = __const("Object::File")
    v1656 = __foreign_send(v14, "catch")
rescue StandardError, SystemStackError
    v1658 = 0
end
begin
    v1660 = __foreign_static("Kernel", "catch")
rescue StandardError, SystemStackError
    v1662 = 0
end
begin
    v1664 = __foreign_static("Process", "catch")
rescue StandardError, SystemStackError
    v1666 = 0
end
begin
    v1668 = __foreign_static("File", "catch")
rescue StandardError, SystemStackError
    v1670 = 0
end
begin
    v1672 = __foreign_static("IO", "catch")
rescue StandardError, SystemStackError
    v1674 = 0
end
begin
    v1676 = __foreign_static("Dir", "catch")
rescue StandardError, SystemStackError
    v1678 = 0
end
begin
    v1680 = __foreign_static("Object", "catch")
rescue StandardError, SystemStackError
    v1682 = 0
end
begin
    v1684 = __foreign_static("Object\\File", "catch")
rescue StandardError, SystemStackError
    v1686 = 0
end
begin
    v1688 = __foreign("catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1690 = 0
end
begin
    v1692 = __foreign_send("rm", "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1694 = 0
end
begin
    v1696 = __foreign_send(nil, "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1698 = 0
end
begin
    v1700 = __foreign_send(1, "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1702 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1704 = __foreign_send(v7, "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1706 = 0
end
begin
    v8 = self
    v1708 = __foreign_send(self, "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1710 = 0
end
begin
    v9 = __const("Kernel")
    v1712 = __foreign_send(v9, "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1714 = 0
end
begin
    v10 = __const("Process")
    v1716 = __foreign_send(v10, "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1718 = 0
end
begin
    v11 = __const("File")
    v1720 = __foreign_send(v11, "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1722 = 0
end
begin
    v12 = __const("IO")
    v1724 = __foreign_send(v12, "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1726 = 0
end
begin
    v13 = Object
    v1728 = __foreign_send(v13, "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1730 = 0
end
begin
    v14 = __const("Object::File")
    v1732 = __foreign_send(v14, "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1734 = 0
end
begin
    v1736 = __foreign_static("Kernel", "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1738 = 0
end
begin
    v1740 = __foreign_static("Process", "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1742 = 0
end
begin
    v1744 = __foreign_static("File", "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1746 = 0
end
begin
    v1748 = __foreign_static("IO", "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1750 = 0
end
begin
    v1752 = __foreign_static("Dir", "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1754 = 0
end
begin
    v1756 = __foreign_static("Object", "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1758 = 0
end
begin
    v1760 = __foreign_static("Object\\File", "catch", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1762 = 0
end
begin
    v1764 = __foreign("catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1766 = 0
end
begin
    v1768 = __foreign_send("rm", "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1770 = 0
end
begin
    v1772 = __foreign_send(nil, "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1774 = 0
end
begin
    v1776 = __foreign_send(1, "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1778 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1780 = __foreign_send(v7, "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1782 = 0
end
begin
    v8 = self
    v1784 = __foreign_send(self, "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1786 = 0
end
begin
    v9 = __const("Kernel")
    v1788 = __foreign_send(v9, "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1790 = 0
end
begin
    v10 = __const("Process")
    v1792 = __foreign_send(v10, "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1794 = 0
end
begin
    v11 = __const("File")
    v1796 = __foreign_send(v11, "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1798 = 0
end
begin
    v12 = __const("IO")
    v1800 = __foreign_send(v12, "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1802 = 0
end
begin
    v13 = Object
    v1804 = __foreign_send(v13, "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1806 = 0
end
begin
    v14 = __const("Object::File")
    v1808 = __foreign_send(v14, "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1810 = 0
end
begin
    v1812 = __foreign_static("Kernel", "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1814 = 0
end
begin
    v1816 = __foreign_static("Process", "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1818 = 0
end
begin
    v1820 = __foreign_static("File", "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1822 = 0
end
begin
    v1824 = __foreign_static("IO", "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1826 = 0
end
begin
    v1828 = __foreign_static("Dir", "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1830 = 0
end
begin
    v1832 = __foreign_static("Object", "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1834 = 0
end
begin
    v1836 = __foreign_static("Object\\File", "catch", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1838 = 0
end
begin
    v1840 = __foreign("catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1842 = 0
end
begin
    v1844 = __foreign_send("rm", "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1846 = 0
end
begin
    v1848 = __foreign_send(nil, "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1850 = 0
end
begin
    v1852 = __foreign_send(1, "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1854 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1856 = __foreign_send(v7, "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1858 = 0
end
begin
    v8 = self
    v1860 = __foreign_send(self, "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1862 = 0
end
begin
    v9 = __const("Kernel")
    v1864 = __foreign_send(v9, "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1866 = 0
end
begin
    v10 = __const("Process")
    v1868 = __foreign_send(v10, "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1870 = 0
end
begin
    v11 = __const("File")
    v1872 = __foreign_send(v11, "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1874 = 0
end
begin
    v12 = __const("IO")
    v1876 = __foreign_send(v12, "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1878 = 0
end
begin
    v13 = Object
    v1880 = __foreign_send(v13, "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1882 = 0
end
begin
    v14 = __const("Object::File")
    v1884 = __foreign_send(v14, "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1886 = 0
end
begin
    v1888 = __foreign_static("Kernel", "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1890 = 0
end
begin
    v1892 = __foreign_static("Process", "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1894 = 0
end
begin
    v1896 = __foreign_static("File", "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1898 = 0
end
begin
    v1900 = __foreign_static("IO", "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1902 = 0
end
begin
    v1904 = __foreign_static("Dir", "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1906 = 0
end
begin
    v1908 = __foreign_static("Object", "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1910 = 0
end
begin
    v1912 = __foreign_static("Object\\File", "catch", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v1914 = 0
end
begin
    v1916 = __foreign("catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1918 = 0
end
begin
    v1920 = __foreign_send("rm", "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1922 = 0
end
begin
    v1924 = __foreign_send(nil, "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1926 = 0
end
begin
    v1928 = __foreign_send(1, "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1930 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v1932 = __foreign_send(v7, "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1934 = 0
end
begin
    v8 = self
    v1936 = __foreign_send(self, "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1938 = 0
end
begin
    v9 = __const("Kernel")
    v1940 = __foreign_send(v9, "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1942 = 0
end
begin
    v10 = __const("Process")
    v1944 = __foreign_send(v10, "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1946 = 0
end
begin
    v11 = __const("File")
    v1948 = __foreign_send(v11, "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1950 = 0
end
begin
    v12 = __const("IO")
    v1952 = __foreign_send(v12, "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1954 = 0
end
begin
    v13 = Object
    v1956 = __foreign_send(v13, "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1958 = 0
end
begin
    v14 = __const("Object::File")
    v1960 = __foreign_send(v14, "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1962 = 0
end
begin
    v1964 = __foreign_static("Kernel", "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1966 = 0
end
begin
    v1968 = __foreign_static("Process", "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1970 = 0
end
begin
    v1972 = __foreign_static("File", "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1974 = 0
end
begin
    v1976 = __foreign_static("IO", "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1978 = 0
end
begin
    v1980 = __foreign_static("Dir", "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1982 = 0
end
begin
    v1984 = __foreign_static("Object", "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1986 = 0
end
begin
    v1988 = __foreign_static("Object\\File", "catch", "TERM", 1)
rescue StandardError, SystemStackError
    v1990 = 0
end
begin
    v1992 = __foreign("class_eval")
rescue StandardError, SystemStackError
    v1994 = 0
end
begin
    v1996 = __foreign_send("rm", "class_eval")
rescue StandardError, SystemStackError
    v1998 = 0
end
begin
    v2000 = __foreign_send(nil, "class_eval")
rescue StandardError, SystemStackError
    v2002 = 0
end
begin
    v2004 = __foreign_send(1, "class_eval")
rescue StandardError, SystemStackError
    v2006 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2008 = __foreign_send(v7, "class_eval")
rescue StandardError, SystemStackError
    v2010 = 0
end
begin
    v8 = self
    v2012 = __foreign_send(self, "class_eval")
rescue StandardError, SystemStackError
    v2014 = 0
end
begin
    v9 = __const("Kernel")
    v2016 = __foreign_send(v9, "class_eval")
rescue StandardError, SystemStackError
    v2018 = 0
end
begin
    v10 = __const("Process")
    v2020 = __foreign_send(v10, "class_eval")
rescue StandardError, SystemStackError
    v2022 = 0
end
begin
    v11 = __const("File")
    v2024 = __foreign_send(v11, "class_eval")
rescue StandardError, SystemStackError
    v2026 = 0
end
begin
    v12 = __const("IO")
    v2028 = __foreign_send(v12, "class_eval")
rescue StandardError, SystemStackError
    v2030 = 0
end
begin
    v13 = Object
    v2032 = __foreign_send(v13, "class_eval")
rescue StandardError, SystemStackError
    v2034 = 0
end
begin
    v14 = __const("Object::File")
    v2036 = __foreign_send(v14, "class_eval")
rescue StandardError, SystemStackError
    v2038 = 0
end
begin
    v2040 = __foreign_static("Kernel", "class_eval")
rescue StandardError, SystemStackError
    v2042 = 0
end
begin
    v2044 = __foreign_static("Process", "class_eval")
rescue StandardError, SystemStackError
    v2046 = 0
end
begin
    v2048 = __foreign_static("File", "class_eval")
rescue StandardError, SystemStackError
    v2050 = 0
end
begin
    v2052 = __foreign_static("IO", "class_eval")
rescue StandardError, SystemStackError
    v2054 = 0
end
begin
    v2056 = __foreign_static("Dir", "class_eval")
rescue StandardError, SystemStackError
    v2058 = 0
end
begin
    v2060 = __foreign_static("Object", "class_eval")
rescue StandardError, SystemStackError
    v2062 = 0
end
begin
    v2064 = __foreign_static("Object\\File", "class_eval")
rescue StandardError, SystemStackError
    v2066 = 0
end
begin
    v2068 = __foreign("class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2070 = 0
end
begin
    v2072 = __foreign_send("rm", "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2074 = 0
end
begin
    v2076 = __foreign_send(nil, "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2078 = 0
end
begin
    v2080 = __foreign_send(1, "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2082 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2084 = __foreign_send(v7, "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2086 = 0
end
begin
    v8 = self
    v2088 = __foreign_send(self, "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2090 = 0
end
begin
    v9 = __const("Kernel")
    v2092 = __foreign_send(v9, "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2094 = 0
end
begin
    v10 = __const("Process")
    v2096 = __foreign_send(v10, "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2098 = 0
end
begin
    v11 = __const("File")
    v2100 = __foreign_send(v11, "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2102 = 0
end
begin
    v12 = __const("IO")
    v2104 = __foreign_send(v12, "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2106 = 0
end
begin
    v13 = Object
    v2108 = __foreign_send(v13, "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2110 = 0
end
begin
    v14 = __const("Object::File")
    v2112 = __foreign_send(v14, "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2114 = 0
end
begin
    v2116 = __foreign_static("Kernel", "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2118 = 0
end
begin
    v2120 = __foreign_static("Process", "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2122 = 0
end
begin
    v2124 = __foreign_static("File", "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2126 = 0
end
begin
    v2128 = __foreign_static("IO", "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2130 = 0
end
begin
    v2132 = __foreign_static("Dir", "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2134 = 0
end
begin
    v2136 = __foreign_static("Object", "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2138 = 0
end
begin
    v2140 = __foreign_static("Object\\File", "class_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2142 = 0
end
begin
    v2144 = __foreign("class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2146 = 0
end
begin
    v2148 = __foreign_send("rm", "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2150 = 0
end
begin
    v2152 = __foreign_send(nil, "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2154 = 0
end
begin
    v2156 = __foreign_send(1, "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2158 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2160 = __foreign_send(v7, "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2162 = 0
end
begin
    v8 = self
    v2164 = __foreign_send(self, "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2166 = 0
end
begin
    v9 = __const("Kernel")
    v2168 = __foreign_send(v9, "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2170 = 0
end
begin
    v10 = __const("Process")
    v2172 = __foreign_send(v10, "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2174 = 0
end
begin
    v11 = __const("File")
    v2176 = __foreign_send(v11, "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2178 = 0
end
begin
    v12 = __const("IO")
    v2180 = __foreign_send(v12, "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2182 = 0
end
begin
    v13 = Object
    v2184 = __foreign_send(v13, "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2186 = 0
end
begin
    v14 = __const("Object::File")
    v2188 = __foreign_send(v14, "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2190 = 0
end
begin
    v2192 = __foreign_static("Kernel", "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2194 = 0
end
begin
    v2196 = __foreign_static("Process", "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2198 = 0
end
begin
    v2200 = __foreign_static("File", "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2202 = 0
end
begin
    v2204 = __foreign_static("IO", "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2206 = 0
end
begin
    v2208 = __foreign_static("Dir", "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2210 = 0
end
begin
    v2212 = __foreign_static("Object", "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2214 = 0
end
begin
    v2216 = __foreign_static("Object\\File", "class_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2218 = 0
end
begin
    v2220 = __foreign("class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2222 = 0
end
begin
    v2224 = __foreign_send("rm", "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2226 = 0
end
begin
    v2228 = __foreign_send(nil, "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2230 = 0
end
begin
    v2232 = __foreign_send(1, "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2234 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2236 = __foreign_send(v7, "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2238 = 0
end
begin
    v8 = self
    v2240 = __foreign_send(self, "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2242 = 0
end
begin
    v9 = __const("Kernel")
    v2244 = __foreign_send(v9, "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2246 = 0
end
begin
    v10 = __const("Process")
    v2248 = __foreign_send(v10, "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2250 = 0
end
begin
    v11 = __const("File")
    v2252 = __foreign_send(v11, "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2254 = 0
end
begin
    v12 = __const("IO")
    v2256 = __foreign_send(v12, "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2258 = 0
end
begin
    v13 = Object
    v2260 = __foreign_send(v13, "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2262 = 0
end
begin
    v14 = __const("Object::File")
    v2264 = __foreign_send(v14, "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2266 = 0
end
begin
    v2268 = __foreign_static("Kernel", "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2270 = 0
end
begin
    v2272 = __foreign_static("Process", "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2274 = 0
end
begin
    v2276 = __foreign_static("File", "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2278 = 0
end
begin
    v2280 = __foreign_static("IO", "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2282 = 0
end
begin
    v2284 = __foreign_static("Dir", "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2286 = 0
end
begin
    v2288 = __foreign_static("Object", "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2290 = 0
end
begin
    v2292 = __foreign_static("Object\\File", "class_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2294 = 0
end
begin
    v2296 = __foreign("class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2298 = 0
end
begin
    v2300 = __foreign_send("rm", "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2302 = 0
end
begin
    v2304 = __foreign_send(nil, "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2306 = 0
end
begin
    v2308 = __foreign_send(1, "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2310 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2312 = __foreign_send(v7, "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2314 = 0
end
begin
    v8 = self
    v2316 = __foreign_send(self, "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2318 = 0
end
begin
    v9 = __const("Kernel")
    v2320 = __foreign_send(v9, "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2322 = 0
end
begin
    v10 = __const("Process")
    v2324 = __foreign_send(v10, "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2326 = 0
end
begin
    v11 = __const("File")
    v2328 = __foreign_send(v11, "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2330 = 0
end
begin
    v12 = __const("IO")
    v2332 = __foreign_send(v12, "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2334 = 0
end
begin
    v13 = Object
    v2336 = __foreign_send(v13, "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2338 = 0
end
begin
    v14 = __const("Object::File")
    v2340 = __foreign_send(v14, "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2342 = 0
end
begin
    v2344 = __foreign_static("Kernel", "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2346 = 0
end
begin
    v2348 = __foreign_static("Process", "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2350 = 0
end
begin
    v2352 = __foreign_static("File", "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2354 = 0
end
begin
    v2356 = __foreign_static("IO", "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2358 = 0
end
begin
    v2360 = __foreign_static("Dir", "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2362 = 0
end
begin
    v2364 = __foreign_static("Object", "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2366 = 0
end
begin
    v2368 = __foreign_static("Object\\File", "class_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2370 = 0
end
begin
    v2372 = __foreign("eval")
rescue StandardError, SystemStackError
    v2374 = 0
end
begin
    v2376 = __foreign_send("rm", "eval")
rescue StandardError, SystemStackError
    v2378 = 0
end
begin
    v2380 = __foreign_send(nil, "eval")
rescue StandardError, SystemStackError
    v2382 = 0
end
begin
    v2384 = __foreign_send(1, "eval")
rescue StandardError, SystemStackError
    v2386 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2388 = __foreign_send(v7, "eval")
rescue StandardError, SystemStackError
    v2390 = 0
end
begin
    v8 = self
    v2392 = __foreign_send(self, "eval")
rescue StandardError, SystemStackError
    v2394 = 0
end
begin
    v9 = __const("Kernel")
    v2396 = __foreign_send(v9, "eval")
rescue StandardError, SystemStackError
    v2398 = 0
end
begin
    v10 = __const("Process")
    v2400 = __foreign_send(v10, "eval")
rescue StandardError, SystemStackError
    v2402 = 0
end
begin
    v11 = __const("File")
    v2404 = __foreign_send(v11, "eval")
rescue StandardError, SystemStackError
    v2406 = 0
end
begin
    v12 = __const("IO")
    v2408 = __foreign_send(v12, "eval")
rescue StandardError, SystemStackError
    v2410 = 0
end
begin
    v13 = Object
    v2412 = __foreign_send(v13, "eval")
rescue StandardError, SystemStackError
    v2414 = 0
end
begin
    v14 = __const("Object::File")
    v2416 = __foreign_send(v14, "eval")
rescue StandardError, SystemStackError
    v2418 = 0
end
begin
    v2420 = __foreign_static("Kernel", "eval")
rescue StandardError, SystemStackError
    v2422 = 0
end
begin
    v2424 = __foreign_static("Process", "eval")
rescue StandardError, SystemStackError
    v2426 = 0
end
begin
    v2428 = __foreign_static("File", "eval")
rescue StandardError, SystemStackError
    v2430 = 0
end
begin
    v2432 = __foreign_static("IO", "eval")
rescue StandardError, SystemStackError
    v2434 = 0
end
begin
    v2436 = __foreign_static("Dir", "eval")
rescue StandardError, SystemStackError
    v2438 = 0
end
begin
    v2440 = __foreign_static("Object", "eval")
rescue StandardError, SystemStackError
    v2442 = 0
end
begin
    v2444 = __foreign_static("Object\\File", "eval")
rescue StandardError, SystemStackError
    v2446 = 0
end
begin
    v2448 = __foreign("eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2450 = 0
end
begin
    v2452 = __foreign_send("rm", "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2454 = 0
end
begin
    v2456 = __foreign_send(nil, "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2458 = 0
end
begin
    v2460 = __foreign_send(1, "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2462 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2464 = __foreign_send(v7, "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2466 = 0
end
begin
    v8 = self
    v2468 = __foreign_send(self, "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2470 = 0
end
begin
    v9 = __const("Kernel")
    v2472 = __foreign_send(v9, "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2474 = 0
end
begin
    v10 = __const("Process")
    v2476 = __foreign_send(v10, "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2478 = 0
end
begin
    v11 = __const("File")
    v2480 = __foreign_send(v11, "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2482 = 0
end
begin
    v12 = __const("IO")
    v2484 = __foreign_send(v12, "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2486 = 0
end
begin
    v13 = Object
    v2488 = __foreign_send(v13, "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2490 = 0
end
begin
    v14 = __const("Object::File")
    v2492 = __foreign_send(v14, "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2494 = 0
end
begin
    v2496 = __foreign_static("Kernel", "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2498 = 0
end
begin
    v2500 = __foreign_static("Process", "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2502 = 0
end
begin
    v2504 = __foreign_static("File", "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2506 = 0
end
begin
    v2508 = __foreign_static("IO", "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2510 = 0
end
begin
    v2512 = __foreign_static("Dir", "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2514 = 0
end
begin
    v2516 = __foreign_static("Object", "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2518 = 0
end
begin
    v2520 = __foreign_static("Object\\File", "eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2522 = 0
end
begin
    v2524 = __foreign("eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2526 = 0
end
begin
    v2528 = __foreign_send("rm", "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2530 = 0
end
begin
    v2532 = __foreign_send(nil, "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2534 = 0
end
begin
    v2536 = __foreign_send(1, "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2538 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2540 = __foreign_send(v7, "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2542 = 0
end
begin
    v8 = self
    v2544 = __foreign_send(self, "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2546 = 0
end
begin
    v9 = __const("Kernel")
    v2548 = __foreign_send(v9, "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2550 = 0
end
begin
    v10 = __const("Process")
    v2552 = __foreign_send(v10, "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2554 = 0
end
begin
    v11 = __const("File")
    v2556 = __foreign_send(v11, "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2558 = 0
end
begin
    v12 = __const("IO")
    v2560 = __foreign_send(v12, "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2562 = 0
end
begin
    v13 = Object
    v2564 = __foreign_send(v13, "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2566 = 0
end
begin
    v14 = __const("Object::File")
    v2568 = __foreign_send(v14, "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2570 = 0
end
begin
    v2572 = __foreign_static("Kernel", "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2574 = 0
end
begin
    v2576 = __foreign_static("Process", "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2578 = 0
end
begin
    v2580 = __foreign_static("File", "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2582 = 0
end
begin
    v2584 = __foreign_static("IO", "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2586 = 0
end
begin
    v2588 = __foreign_static("Dir", "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2590 = 0
end
begin
    v2592 = __foreign_static("Object", "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2594 = 0
end
begin
    v2596 = __foreign_static("Object\\File", "eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2598 = 0
end
begin
    v2600 = __foreign("eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2602 = 0
end
begin
    v2604 = __foreign_send("rm", "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2606 = 0
end
begin
    v2608 = __foreign_send(nil, "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2610 = 0
end
begin
    v2612 = __foreign_send(1, "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2614 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2616 = __foreign_send(v7, "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2618 = 0
end
begin
    v8 = self
    v2620 = __foreign_send(self, "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2622 = 0
end
begin
    v9 = __const("Kernel")
    v2624 = __foreign_send(v9, "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2626 = 0
end
begin
    v10 = __const("Process")
    v2628 = __foreign_send(v10, "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2630 = 0
end
begin
    v11 = __const("File")
    v2632 = __foreign_send(v11, "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2634 = 0
end
begin
    v12 = __const("IO")
    v2636 = __foreign_send(v12, "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2638 = 0
end
begin
    v13 = Object
    v2640 = __foreign_send(v13, "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2642 = 0
end
begin
    v14 = __const("Object::File")
    v2644 = __foreign_send(v14, "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2646 = 0
end
begin
    v2648 = __foreign_static("Kernel", "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2650 = 0
end
begin
    v2652 = __foreign_static("Process", "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2654 = 0
end
begin
    v2656 = __foreign_static("File", "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2658 = 0
end
begin
    v2660 = __foreign_static("IO", "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2662 = 0
end
begin
    v2664 = __foreign_static("Dir", "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2666 = 0
end
begin
    v2668 = __foreign_static("Object", "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2670 = 0
end
begin
    v2672 = __foreign_static("Object\\File", "eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2674 = 0
end
begin
    v2676 = __foreign("eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2678 = 0
end
begin
    v2680 = __foreign_send("rm", "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2682 = 0
end
begin
    v2684 = __foreign_send(nil, "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2686 = 0
end
begin
    v2688 = __foreign_send(1, "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2690 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2692 = __foreign_send(v7, "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2694 = 0
end
begin
    v8 = self
    v2696 = __foreign_send(self, "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2698 = 0
end
begin
    v9 = __const("Kernel")
    v2700 = __foreign_send(v9, "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2702 = 0
end
begin
    v10 = __const("Process")
    v2704 = __foreign_send(v10, "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2706 = 0
end
begin
    v11 = __const("File")
    v2708 = __foreign_send(v11, "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2710 = 0
end
begin
    v12 = __const("IO")
    v2712 = __foreign_send(v12, "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2714 = 0
end
begin
    v13 = Object
    v2716 = __foreign_send(v13, "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2718 = 0
end
begin
    v14 = __const("Object::File")
    v2720 = __foreign_send(v14, "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2722 = 0
end
begin
    v2724 = __foreign_static("Kernel", "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2726 = 0
end
begin
    v2728 = __foreign_static("Process", "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2730 = 0
end
begin
    v2732 = __foreign_static("File", "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2734 = 0
end
begin
    v2736 = __foreign_static("IO", "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2738 = 0
end
begin
    v2740 = __foreign_static("Dir", "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2742 = 0
end
begin
    v2744 = __foreign_static("Object", "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2746 = 0
end
begin
    v2748 = __foreign_static("Object\\File", "eval", "TERM", 1)
rescue StandardError, SystemStackError
    v2750 = 0
end
begin
    v2752 = __foreign("exec")
rescue StandardError, SystemStackError
    v2754 = 0
end
begin
    v2756 = __foreign_send("rm", "exec")
rescue StandardError, SystemStackError
    v2758 = 0
end
begin
    v2760 = __foreign_send(nil, "exec")
rescue StandardError, SystemStackError
    v2762 = 0
end
begin
    v2764 = __foreign_send(1, "exec")
rescue StandardError, SystemStackError
    v2766 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2768 = __foreign_send(v7, "exec")
rescue StandardError, SystemStackError
    v2770 = 0
end
begin
    v8 = self
    v2772 = __foreign_send(self, "exec")
rescue StandardError, SystemStackError
    v2774 = 0
end
begin
    v9 = __const("Kernel")
    v2776 = __foreign_send(v9, "exec")
rescue StandardError, SystemStackError
    v2778 = 0
end
begin
    v10 = __const("Process")
    v2780 = __foreign_send(v10, "exec")
rescue StandardError, SystemStackError
    v2782 = 0
end
begin
    v11 = __const("File")
    v2784 = __foreign_send(v11, "exec")
rescue StandardError, SystemStackError
    v2786 = 0
end
begin
    v12 = __const("IO")
    v2788 = __foreign_send(v12, "exec")
rescue StandardError, SystemStackError
    v2790 = 0
end
begin
    v13 = Object
    v2792 = __foreign_send(v13, "exec")
rescue StandardError, SystemStackError
    v2794 = 0
end
begin
    v14 = __const("Object::File")
    v2796 = __foreign_send(v14, "exec")
rescue StandardError, SystemStackError
    v2798 = 0
end
begin
    v2800 = __foreign_static("Kernel", "exec")
rescue StandardError, SystemStackError
    v2802 = 0
end
begin
    v2804 = __foreign_static("Process", "exec")
rescue StandardError, SystemStackError
    v2806 = 0
end
begin
    v2808 = __foreign_static("File", "exec")
rescue StandardError, SystemStackError
    v2810 = 0
end
begin
    v2812 = __foreign_static("IO", "exec")
rescue StandardError, SystemStackError
    v2814 = 0
end
begin
    v2816 = __foreign_static("Dir", "exec")
rescue StandardError, SystemStackError
    v2818 = 0
end
begin
    v2820 = __foreign_static("Object", "exec")
rescue StandardError, SystemStackError
    v2822 = 0
end
begin
    v2824 = __foreign_static("Object\\File", "exec")
rescue StandardError, SystemStackError
    v2826 = 0
end
begin
    v2828 = __foreign("exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2830 = 0
end
begin
    v2832 = __foreign_send("rm", "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2834 = 0
end
begin
    v2836 = __foreign_send(nil, "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2838 = 0
end
begin
    v2840 = __foreign_send(1, "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2842 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2844 = __foreign_send(v7, "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2846 = 0
end
begin
    v8 = self
    v2848 = __foreign_send(self, "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2850 = 0
end
begin
    v9 = __const("Kernel")
    v2852 = __foreign_send(v9, "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2854 = 0
end
begin
    v10 = __const("Process")
    v2856 = __foreign_send(v10, "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2858 = 0
end
begin
    v11 = __const("File")
    v2860 = __foreign_send(v11, "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2862 = 0
end
begin
    v12 = __const("IO")
    v2864 = __foreign_send(v12, "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2866 = 0
end
begin
    v13 = Object
    v2868 = __foreign_send(v13, "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2870 = 0
end
begin
    v14 = __const("Object::File")
    v2872 = __foreign_send(v14, "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2874 = 0
end
begin
    v2876 = __foreign_static("Kernel", "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2878 = 0
end
begin
    v2880 = __foreign_static("Process", "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2882 = 0
end
begin
    v2884 = __foreign_static("File", "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2886 = 0
end
begin
    v2888 = __foreign_static("IO", "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2890 = 0
end
begin
    v2892 = __foreign_static("Dir", "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2894 = 0
end
begin
    v2896 = __foreign_static("Object", "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2898 = 0
end
begin
    v2900 = __foreign_static("Object\\File", "exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2902 = 0
end
begin
    v2904 = __foreign("exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2906 = 0
end
begin
    v2908 = __foreign_send("rm", "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2910 = 0
end
begin
    v2912 = __foreign_send(nil, "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2914 = 0
end
begin
    v2916 = __foreign_send(1, "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2918 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2920 = __foreign_send(v7, "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2922 = 0
end
begin
    v8 = self
    v2924 = __foreign_send(self, "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2926 = 0
end
begin
    v9 = __const("Kernel")
    v2928 = __foreign_send(v9, "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2930 = 0
end
begin
    v10 = __const("Process")
    v2932 = __foreign_send(v10, "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2934 = 0
end
begin
    v11 = __const("File")
    v2936 = __foreign_send(v11, "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2938 = 0
end
begin
    v12 = __const("IO")
    v2940 = __foreign_send(v12, "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2942 = 0
end
begin
    v13 = Object
    v2944 = __foreign_send(v13, "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2946 = 0
end
begin
    v14 = __const("Object::File")
    v2948 = __foreign_send(v14, "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2950 = 0
end
begin
    v2952 = __foreign_static("Kernel", "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2954 = 0
end
begin
    v2956 = __foreign_static("Process", "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2958 = 0
end
begin
    v2960 = __foreign_static("File", "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2962 = 0
end
begin
    v2964 = __foreign_static("IO", "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2966 = 0
end
begin
    v2968 = __foreign_static("Dir", "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2970 = 0
end
begin
    v2972 = __foreign_static("Object", "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2974 = 0
end
begin
    v2976 = __foreign_static("Object\\File", "exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2978 = 0
end
begin
    v2980 = __foreign("exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2982 = 0
end
begin
    v2984 = __foreign_send("rm", "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2986 = 0
end
begin
    v2988 = __foreign_send(nil, "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2990 = 0
end
begin
    v2992 = __foreign_send(1, "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2994 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v2996 = __foreign_send(v7, "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v2998 = 0
end
begin
    v8 = self
    v3000 = __foreign_send(self, "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3002 = 0
end
begin
    v9 = __const("Kernel")
    v3004 = __foreign_send(v9, "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3006 = 0
end
begin
    v10 = __const("Process")
    v3008 = __foreign_send(v10, "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3010 = 0
end
begin
    v11 = __const("File")
    v3012 = __foreign_send(v11, "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3014 = 0
end
begin
    v12 = __const("IO")
    v3016 = __foreign_send(v12, "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3018 = 0
end
begin
    v13 = Object
    v3020 = __foreign_send(v13, "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3022 = 0
end
begin
    v14 = __const("Object::File")
    v3024 = __foreign_send(v14, "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3026 = 0
end
begin
    v3028 = __foreign_static("Kernel", "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3030 = 0
end
begin
    v3032 = __foreign_static("Process", "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3034 = 0
end
begin
    v3036 = __foreign_static("File", "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3038 = 0
end
begin
    v3040 = __foreign_static("IO", "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3042 = 0
end
begin
    v3044 = __foreign_static("Dir", "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3046 = 0
end
begin
    v3048 = __foreign_static("Object", "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3050 = 0
end
begin
    v3052 = __foreign_static("Object\\File", "exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3054 = 0
end
begin
    v3056 = __foreign("exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3058 = 0
end
begin
    v3060 = __foreign_send("rm", "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3062 = 0
end
begin
    v3064 = __foreign_send(nil, "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3066 = 0
end
begin
    v3068 = __foreign_send(1, "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3070 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3072 = __foreign_send(v7, "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3074 = 0
end
begin
    v8 = self
    v3076 = __foreign_send(self, "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3078 = 0
end
begin
    v9 = __const("Kernel")
    v3080 = __foreign_send(v9, "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3082 = 0
end
begin
    v10 = __const("Process")
    v3084 = __foreign_send(v10, "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3086 = 0
end
begin
    v11 = __const("File")
    v3088 = __foreign_send(v11, "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3090 = 0
end
begin
    v12 = __const("IO")
    v3092 = __foreign_send(v12, "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3094 = 0
end
begin
    v13 = Object
    v3096 = __foreign_send(v13, "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3098 = 0
end
begin
    v14 = __const("Object::File")
    v3100 = __foreign_send(v14, "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3102 = 0
end
begin
    v3104 = __foreign_static("Kernel", "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3106 = 0
end
begin
    v3108 = __foreign_static("Process", "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3110 = 0
end
begin
    v3112 = __foreign_static("File", "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3114 = 0
end
begin
    v3116 = __foreign_static("IO", "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3118 = 0
end
begin
    v3120 = __foreign_static("Dir", "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3122 = 0
end
begin
    v3124 = __foreign_static("Object", "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3126 = 0
end
begin
    v3128 = __foreign_static("Object\\File", "exec", "TERM", 1)
rescue StandardError, SystemStackError
    v3130 = 0
end
begin
    v3132 = __foreign("exit")
rescue StandardError, SystemStackError
    v3134 = 0
end
begin
    v3136 = __foreign_send("rm", "exit")
rescue StandardError, SystemStackError
    v3138 = 0
end
begin
    v3140 = __foreign_send(nil, "exit")
rescue StandardError, SystemStackError
    v3142 = 0
end
begin
    v3144 = __foreign_send(1, "exit")
rescue StandardError, SystemStackError
    v3146 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3148 = __foreign_send(v7, "exit")
rescue StandardError, SystemStackError
    v3150 = 0
end
begin
    v8 = self
    v3152 = __foreign_send(self, "exit")
rescue StandardError, SystemStackError
    v3154 = 0
end
begin
    v9 = __const("Kernel")
    v3156 = __foreign_send(v9, "exit")
rescue StandardError, SystemStackError
    v3158 = 0
end
begin
    v10 = __const("Process")
    v3160 = __foreign_send(v10, "exit")
rescue StandardError, SystemStackError
    v3162 = 0
end
begin
    v11 = __const("File")
    v3164 = __foreign_send(v11, "exit")
rescue StandardError, SystemStackError
    v3166 = 0
end
begin
    v12 = __const("IO")
    v3168 = __foreign_send(v12, "exit")
rescue StandardError, SystemStackError
    v3170 = 0
end
begin
    v13 = Object
    v3172 = __foreign_send(v13, "exit")
rescue StandardError, SystemStackError
    v3174 = 0
end
begin
    v14 = __const("Object::File")
    v3176 = __foreign_send(v14, "exit")
rescue StandardError, SystemStackError
    v3178 = 0
end
begin
    v3180 = __foreign_static("Kernel", "exit")
rescue StandardError, SystemStackError
    v3182 = 0
end
begin
    v3184 = __foreign_static("Process", "exit")
rescue StandardError, SystemStackError
    v3186 = 0
end
begin
    v3188 = __foreign_static("File", "exit")
rescue StandardError, SystemStackError
    v3190 = 0
end
begin
    v3192 = __foreign_static("IO", "exit")
rescue StandardError, SystemStackError
    v3194 = 0
end
begin
    v3196 = __foreign_static("Dir", "exit")
rescue StandardError, SystemStackError
    v3198 = 0
end
begin
    v3200 = __foreign_static("Object", "exit")
rescue StandardError, SystemStackError
    v3202 = 0
end
begin
    v3204 = __foreign_static("Object\\File", "exit")
rescue StandardError, SystemStackError
    v3206 = 0
end
begin
    v3208 = __foreign("exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3210 = 0
end
begin
    v3212 = __foreign_send("rm", "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3214 = 0
end
begin
    v3216 = __foreign_send(nil, "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3218 = 0
end
begin
    v3220 = __foreign_send(1, "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3222 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3224 = __foreign_send(v7, "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3226 = 0
end
begin
    v8 = self
    v3228 = __foreign_send(self, "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3230 = 0
end
begin
    v9 = __const("Kernel")
    v3232 = __foreign_send(v9, "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3234 = 0
end
begin
    v10 = __const("Process")
    v3236 = __foreign_send(v10, "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3238 = 0
end
begin
    v11 = __const("File")
    v3240 = __foreign_send(v11, "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3242 = 0
end
begin
    v12 = __const("IO")
    v3244 = __foreign_send(v12, "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3246 = 0
end
begin
    v13 = Object
    v3248 = __foreign_send(v13, "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3250 = 0
end
begin
    v14 = __const("Object::File")
    v3252 = __foreign_send(v14, "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3254 = 0
end
begin
    v3256 = __foreign_static("Kernel", "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3258 = 0
end
begin
    v3260 = __foreign_static("Process", "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3262 = 0
end
begin
    v3264 = __foreign_static("File", "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3266 = 0
end
begin
    v3268 = __foreign_static("IO", "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3270 = 0
end
begin
    v3272 = __foreign_static("Dir", "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3274 = 0
end
begin
    v3276 = __foreign_static("Object", "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3278 = 0
end
begin
    v3280 = __foreign_static("Object\\File", "exit", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3282 = 0
end
begin
    v3284 = __foreign("exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3286 = 0
end
begin
    v3288 = __foreign_send("rm", "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3290 = 0
end
begin
    v3292 = __foreign_send(nil, "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3294 = 0
end
begin
    v3296 = __foreign_send(1, "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3298 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3300 = __foreign_send(v7, "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3302 = 0
end
begin
    v8 = self
    v3304 = __foreign_send(self, "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3306 = 0
end
begin
    v9 = __const("Kernel")
    v3308 = __foreign_send(v9, "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3310 = 0
end
begin
    v10 = __const("Process")
    v3312 = __foreign_send(v10, "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3314 = 0
end
begin
    v11 = __const("File")
    v3316 = __foreign_send(v11, "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3318 = 0
end
begin
    v12 = __const("IO")
    v3320 = __foreign_send(v12, "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3322 = 0
end
begin
    v13 = Object
    v3324 = __foreign_send(v13, "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3326 = 0
end
begin
    v14 = __const("Object::File")
    v3328 = __foreign_send(v14, "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3330 = 0
end
begin
    v3332 = __foreign_static("Kernel", "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3334 = 0
end
begin
    v3336 = __foreign_static("Process", "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3338 = 0
end
begin
    v3340 = __foreign_static("File", "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3342 = 0
end
begin
    v3344 = __foreign_static("IO", "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3346 = 0
end
begin
    v3348 = __foreign_static("Dir", "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3350 = 0
end
begin
    v3352 = __foreign_static("Object", "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3354 = 0
end
begin
    v3356 = __foreign_static("Object\\File", "exit", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3358 = 0
end
begin
    v3360 = __foreign("exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3362 = 0
end
begin
    v3364 = __foreign_send("rm", "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3366 = 0
end
begin
    v3368 = __foreign_send(nil, "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3370 = 0
end
begin
    v3372 = __foreign_send(1, "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3374 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3376 = __foreign_send(v7, "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3378 = 0
end
begin
    v8 = self
    v3380 = __foreign_send(self, "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3382 = 0
end
begin
    v9 = __const("Kernel")
    v3384 = __foreign_send(v9, "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3386 = 0
end
begin
    v10 = __const("Process")
    v3388 = __foreign_send(v10, "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3390 = 0
end
begin
    v11 = __const("File")
    v3392 = __foreign_send(v11, "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3394 = 0
end
begin
    v12 = __const("IO")
    v3396 = __foreign_send(v12, "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3398 = 0
end
begin
    v13 = Object
    v3400 = __foreign_send(v13, "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3402 = 0
end
begin
    v14 = __const("Object::File")
    v3404 = __foreign_send(v14, "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3406 = 0
end
begin
    v3408 = __foreign_static("Kernel", "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3410 = 0
end
begin
    v3412 = __foreign_static("Process", "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3414 = 0
end
begin
    v3416 = __foreign_static("File", "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3418 = 0
end
begin
    v3420 = __foreign_static("IO", "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3422 = 0
end
begin
    v3424 = __foreign_static("Dir", "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3426 = 0
end
begin
    v3428 = __foreign_static("Object", "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3430 = 0
end
begin
    v3432 = __foreign_static("Object\\File", "exit", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3434 = 0
end
begin
    v3436 = __foreign("exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3438 = 0
end
begin
    v3440 = __foreign_send("rm", "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3442 = 0
end
begin
    v3444 = __foreign_send(nil, "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3446 = 0
end
begin
    v3448 = __foreign_send(1, "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3450 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3452 = __foreign_send(v7, "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3454 = 0
end
begin
    v8 = self
    v3456 = __foreign_send(self, "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3458 = 0
end
begin
    v9 = __const("Kernel")
    v3460 = __foreign_send(v9, "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3462 = 0
end
begin
    v10 = __const("Process")
    v3464 = __foreign_send(v10, "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3466 = 0
end
begin
    v11 = __const("File")
    v3468 = __foreign_send(v11, "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3470 = 0
end
begin
    v12 = __const("IO")
    v3472 = __foreign_send(v12, "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3474 = 0
end
begin
    v13 = Object
    v3476 = __foreign_send(v13, "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3478 = 0
end
begin
    v14 = __const("Object::File")
    v3480 = __foreign_send(v14, "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3482 = 0
end
begin
    v3484 = __foreign_static("Kernel", "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3486 = 0
end
begin
    v3488 = __foreign_static("Process", "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3490 = 0
end
begin
    v3492 = __foreign_static("File", "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3494 = 0
end
begin
    v3496 = __foreign_static("IO", "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3498 = 0
end
begin
    v3500 = __foreign_static("Dir", "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3502 = 0
end
begin
    v3504 = __foreign_static("Object", "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3506 = 0
end
begin
    v3508 = __foreign_static("Object\\File", "exit", "TERM", 1)
rescue StandardError, SystemStackError
    v3510 = 0
end
begin
    v3512 = __foreign("exit!")
rescue StandardError, SystemStackError
    v3514 = 0
end
begin
    v3516 = __foreign_send("rm", "exit!")
rescue StandardError, SystemStackError
    v3518 = 0
end
begin
    v3520 = __foreign_send(nil, "exit!")
rescue StandardError, SystemStackError
    v3522 = 0
end
begin
    v3524 = __foreign_send(1, "exit!")
rescue StandardError, SystemStackError
    v3526 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3528 = __foreign_send(v7, "exit!")
rescue StandardError, SystemStackError
    v3530 = 0
end
begin
    v8 = self
    v3532 = __foreign_send(self, "exit!")
rescue StandardError, SystemStackError
    v3534 = 0
end
begin
    v9 = __const("Kernel")
    v3536 = __foreign_send(v9, "exit!")
rescue StandardError, SystemStackError
    v3538 = 0
end
begin
    v10 = __const("Process")
    v3540 = __foreign_send(v10, "exit!")
rescue StandardError, SystemStackError
    v3542 = 0
end
begin
    v11 = __const("File")
    v3544 = __foreign_send(v11, "exit!")
rescue StandardError, SystemStackError
    v3546 = 0
end
begin
    v12 = __const("IO")
    v3548 = __foreign_send(v12, "exit!")
rescue StandardError, SystemStackError
    v3550 = 0
end
begin
    v13 = Object
    v3552 = __foreign_send(v13, "exit!")
rescue StandardError, SystemStackError
    v3554 = 0
end
begin
    v14 = __const("Object::File")
    v3556 = __foreign_send(v14, "exit!")
rescue StandardError, SystemStackError
    v3558 = 0
end
begin
    v3560 = __foreign_static("Kernel", "exit!")
rescue StandardError, SystemStackError
    v3562 = 0
end
begin
    v3564 = __foreign_static("Process", "exit!")
rescue StandardError, SystemStackError
    v3566 = 0
end
begin
    v3568 = __foreign_static("File", "exit!")
rescue StandardError, SystemStackError
    v3570 = 0
end
begin
    v3572 = __foreign_static("IO", "exit!")
rescue StandardError, SystemStackError
    v3574 = 0
end
begin
    v3576 = __foreign_static("Dir", "exit!")
rescue StandardError, SystemStackError
    v3578 = 0
end
begin
    v3580 = __foreign_static("Object", "exit!")
rescue StandardError, SystemStackError
    v3582 = 0
end
begin
    v3584 = __foreign_static("Object\\File", "exit!")
rescue StandardError, SystemStackError
    v3586 = 0
end
begin
    v3588 = __foreign("exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3590 = 0
end
begin
    v3592 = __foreign_send("rm", "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3594 = 0
end
begin
    v3596 = __foreign_send(nil, "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3598 = 0
end
begin
    v3600 = __foreign_send(1, "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3602 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3604 = __foreign_send(v7, "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3606 = 0
end
begin
    v8 = self
    v3608 = __foreign_send(self, "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3610 = 0
end
begin
    v9 = __const("Kernel")
    v3612 = __foreign_send(v9, "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3614 = 0
end
begin
    v10 = __const("Process")
    v3616 = __foreign_send(v10, "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3618 = 0
end
begin
    v11 = __const("File")
    v3620 = __foreign_send(v11, "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3622 = 0
end
begin
    v12 = __const("IO")
    v3624 = __foreign_send(v12, "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3626 = 0
end
begin
    v13 = Object
    v3628 = __foreign_send(v13, "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3630 = 0
end
begin
    v14 = __const("Object::File")
    v3632 = __foreign_send(v14, "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3634 = 0
end
begin
    v3636 = __foreign_static("Kernel", "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3638 = 0
end
begin
    v3640 = __foreign_static("Process", "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3642 = 0
end
begin
    v3644 = __foreign_static("File", "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3646 = 0
end
begin
    v3648 = __foreign_static("IO", "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3650 = 0
end
begin
    v3652 = __foreign_static("Dir", "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3654 = 0
end
begin
    v3656 = __foreign_static("Object", "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3658 = 0
end
begin
    v3660 = __foreign_static("Object\\File", "exit!", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3662 = 0
end
begin
    v3664 = __foreign("exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3666 = 0
end
begin
    v3668 = __foreign_send("rm", "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3670 = 0
end
begin
    v3672 = __foreign_send(nil, "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3674 = 0
end
begin
    v3676 = __foreign_send(1, "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3678 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3680 = __foreign_send(v7, "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3682 = 0
end
begin
    v8 = self
    v3684 = __foreign_send(self, "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3686 = 0
end
begin
    v9 = __const("Kernel")
    v3688 = __foreign_send(v9, "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3690 = 0
end
begin
    v10 = __const("Process")
    v3692 = __foreign_send(v10, "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3694 = 0
end
begin
    v11 = __const("File")
    v3696 = __foreign_send(v11, "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3698 = 0
end
begin
    v12 = __const("IO")
    v3700 = __foreign_send(v12, "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3702 = 0
end
begin
    v13 = Object
    v3704 = __foreign_send(v13, "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3706 = 0
end
begin
    v14 = __const("Object::File")
    v3708 = __foreign_send(v14, "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3710 = 0
end
begin
    v3712 = __foreign_static("Kernel", "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3714 = 0
end
begin
    v3716 = __foreign_static("Process", "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3718 = 0
end
begin
    v3720 = __foreign_static("File", "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3722 = 0
end
begin
    v3724 = __foreign_static("IO", "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3726 = 0
end
begin
    v3728 = __foreign_static("Dir", "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3730 = 0
end
begin
    v3732 = __foreign_static("Object", "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3734 = 0
end
begin
    v3736 = __foreign_static("Object\\File", "exit!", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3738 = 0
end
begin
    v3740 = __foreign("exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3742 = 0
end
begin
    v3744 = __foreign_send("rm", "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3746 = 0
end
begin
    v3748 = __foreign_send(nil, "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3750 = 0
end
begin
    v3752 = __foreign_send(1, "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3754 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3756 = __foreign_send(v7, "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3758 = 0
end
begin
    v8 = self
    v3760 = __foreign_send(self, "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3762 = 0
end
begin
    v9 = __const("Kernel")
    v3764 = __foreign_send(v9, "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3766 = 0
end
begin
    v10 = __const("Process")
    v3768 = __foreign_send(v10, "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3770 = 0
end
begin
    v11 = __const("File")
    v3772 = __foreign_send(v11, "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3774 = 0
end
begin
    v12 = __const("IO")
    v3776 = __foreign_send(v12, "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3778 = 0
end
begin
    v13 = Object
    v3780 = __foreign_send(v13, "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3782 = 0
end
begin
    v14 = __const("Object::File")
    v3784 = __foreign_send(v14, "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3786 = 0
end
begin
    v3788 = __foreign_static("Kernel", "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3790 = 0
end
begin
    v3792 = __foreign_static("Process", "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3794 = 0
end
begin
    v3796 = __foreign_static("File", "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3798 = 0
end
begin
    v3800 = __foreign_static("IO", "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3802 = 0
end
begin
    v3804 = __foreign_static("Dir", "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3806 = 0
end
begin
    v3808 = __foreign_static("Object", "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3810 = 0
end
begin
    v3812 = __foreign_static("Object\\File", "exit!", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3814 = 0
end
begin
    v3816 = __foreign("exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3818 = 0
end
begin
    v3820 = __foreign_send("rm", "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3822 = 0
end
begin
    v3824 = __foreign_send(nil, "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3826 = 0
end
begin
    v3828 = __foreign_send(1, "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3830 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3832 = __foreign_send(v7, "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3834 = 0
end
begin
    v8 = self
    v3836 = __foreign_send(self, "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3838 = 0
end
begin
    v9 = __const("Kernel")
    v3840 = __foreign_send(v9, "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3842 = 0
end
begin
    v10 = __const("Process")
    v3844 = __foreign_send(v10, "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3846 = 0
end
begin
    v11 = __const("File")
    v3848 = __foreign_send(v11, "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3850 = 0
end
begin
    v12 = __const("IO")
    v3852 = __foreign_send(v12, "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3854 = 0
end
begin
    v13 = Object
    v3856 = __foreign_send(v13, "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3858 = 0
end
begin
    v14 = __const("Object::File")
    v3860 = __foreign_send(v14, "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3862 = 0
end
begin
    v3864 = __foreign_static("Kernel", "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3866 = 0
end
begin
    v3868 = __foreign_static("Process", "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3870 = 0
end
begin
    v3872 = __foreign_static("File", "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3874 = 0
end
begin
    v3876 = __foreign_static("IO", "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3878 = 0
end
begin
    v3880 = __foreign_static("Dir", "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3882 = 0
end
begin
    v3884 = __foreign_static("Object", "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3886 = 0
end
begin
    v3888 = __foreign_static("Object\\File", "exit!", "TERM", 1)
rescue StandardError, SystemStackError
    v3890 = 0
end
begin
    v3892 = __foreign("fork")
rescue StandardError, SystemStackError
    v3894 = 0
end
begin
    v3896 = __foreign_send("rm", "fork")
rescue StandardError, SystemStackError
    v3898 = 0
end
begin
    v3900 = __foreign_send(nil, "fork")
rescue StandardError, SystemStackError
    v3902 = 0
end
begin
    v3904 = __foreign_send(1, "fork")
rescue StandardError, SystemStackError
    v3906 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3908 = __foreign_send(v7, "fork")
rescue StandardError, SystemStackError
    v3910 = 0
end
begin
    v8 = self
    v3912 = __foreign_send(self, "fork")
rescue StandardError, SystemStackError
    v3914 = 0
end
begin
    v9 = __const("Kernel")
    v3916 = __foreign_send(v9, "fork")
rescue StandardError, SystemStackError
    v3918 = 0
end
begin
    v10 = __const("Process")
    v3920 = __foreign_send(v10, "fork")
rescue StandardError, SystemStackError
    v3922 = 0
end
begin
    v11 = __const("File")
    v3924 = __foreign_send(v11, "fork")
rescue StandardError, SystemStackError
    v3926 = 0
end
begin
    v12 = __const("IO")
    v3928 = __foreign_send(v12, "fork")
rescue StandardError, SystemStackError
    v3930 = 0
end
begin
    v13 = Object
    v3932 = __foreign_send(v13, "fork")
rescue StandardError, SystemStackError
    v3934 = 0
end
begin
    v14 = __const("Object::File")
    v3936 = __foreign_send(v14, "fork")
rescue StandardError, SystemStackError
    v3938 = 0
end
begin
    v3940 = __foreign_static("Kernel", "fork")
rescue StandardError, SystemStackError
    v3942 = 0
end
begin
    v3944 = __foreign_static("Process", "fork")
rescue StandardError, SystemStackError
    v3946 = 0
end
begin
    v3948 = __foreign_static("File", "fork")
rescue StandardError, SystemStackError
    v3950 = 0
end
begin
    v3952 = __foreign_static("IO", "fork")
rescue StandardError, SystemStackError
    v3954 = 0
end
begin
    v3956 = __foreign_static("Dir", "fork")
rescue StandardError, SystemStackError
    v3958 = 0
end
begin
    v3960 = __foreign_static("Object", "fork")
rescue StandardError, SystemStackError
    v3962 = 0
end
begin
    v3964 = __foreign_static("Object\\File", "fork")
rescue StandardError, SystemStackError
    v3966 = 0
end
begin
    v3968 = __foreign("fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3970 = 0
end
begin
    v3972 = __foreign_send("rm", "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3974 = 0
end
begin
    v3976 = __foreign_send(nil, "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3978 = 0
end
begin
    v3980 = __foreign_send(1, "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3982 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v3984 = __foreign_send(v7, "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3986 = 0
end
begin
    v8 = self
    v3988 = __foreign_send(self, "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3990 = 0
end
begin
    v9 = __const("Kernel")
    v3992 = __foreign_send(v9, "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3994 = 0
end
begin
    v10 = __const("Process")
    v3996 = __foreign_send(v10, "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v3998 = 0
end
begin
    v11 = __const("File")
    v4000 = __foreign_send(v11, "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4002 = 0
end
begin
    v12 = __const("IO")
    v4004 = __foreign_send(v12, "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4006 = 0
end
begin
    v13 = Object
    v4008 = __foreign_send(v13, "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4010 = 0
end
begin
    v14 = __const("Object::File")
    v4012 = __foreign_send(v14, "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4014 = 0
end
begin
    v4016 = __foreign_static("Kernel", "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4018 = 0
end
begin
    v4020 = __foreign_static("Process", "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4022 = 0
end
begin
    v4024 = __foreign_static("File", "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4026 = 0
end
begin
    v4028 = __foreign_static("IO", "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4030 = 0
end
begin
    v4032 = __foreign_static("Dir", "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4034 = 0
end
begin
    v4036 = __foreign_static("Object", "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4038 = 0
end
begin
    v4040 = __foreign_static("Object\\File", "fork", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4042 = 0
end
begin
    v4044 = __foreign("fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4046 = 0
end
begin
    v4048 = __foreign_send("rm", "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4050 = 0
end
begin
    v4052 = __foreign_send(nil, "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4054 = 0
end
begin
    v4056 = __foreign_send(1, "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4058 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4060 = __foreign_send(v7, "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4062 = 0
end
begin
    v8 = self
    v4064 = __foreign_send(self, "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4066 = 0
end
begin
    v9 = __const("Kernel")
    v4068 = __foreign_send(v9, "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4070 = 0
end
begin
    v10 = __const("Process")
    v4072 = __foreign_send(v10, "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4074 = 0
end
begin
    v11 = __const("File")
    v4076 = __foreign_send(v11, "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4078 = 0
end
begin
    v12 = __const("IO")
    v4080 = __foreign_send(v12, "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4082 = 0
end
begin
    v13 = Object
    v4084 = __foreign_send(v13, "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4086 = 0
end
begin
    v14 = __const("Object::File")
    v4088 = __foreign_send(v14, "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4090 = 0
end
begin
    v4092 = __foreign_static("Kernel", "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4094 = 0
end
begin
    v4096 = __foreign_static("Process", "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4098 = 0
end
begin
    v4100 = __foreign_static("File", "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4102 = 0
end
begin
    v4104 = __foreign_static("IO", "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4106 = 0
end
begin
    v4108 = __foreign_static("Dir", "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4110 = 0
end
begin
    v4112 = __foreign_static("Object", "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4114 = 0
end
begin
    v4116 = __foreign_static("Object\\File", "fork", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4118 = 0
end
begin
    v4120 = __foreign("fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4122 = 0
end
begin
    v4124 = __foreign_send("rm", "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4126 = 0
end
begin
    v4128 = __foreign_send(nil, "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4130 = 0
end
begin
    v4132 = __foreign_send(1, "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4134 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4136 = __foreign_send(v7, "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4138 = 0
end
begin
    v8 = self
    v4140 = __foreign_send(self, "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4142 = 0
end
begin
    v9 = __const("Kernel")
    v4144 = __foreign_send(v9, "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4146 = 0
end
begin
    v10 = __const("Process")
    v4148 = __foreign_send(v10, "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4150 = 0
end
begin
    v11 = __const("File")
    v4152 = __foreign_send(v11, "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4154 = 0
end
begin
    v12 = __const("IO")
    v4156 = __foreign_send(v12, "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4158 = 0
end
begin
    v13 = Object
    v4160 = __foreign_send(v13, "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4162 = 0
end
begin
    v14 = __const("Object::File")
    v4164 = __foreign_send(v14, "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4166 = 0
end
begin
    v4168 = __foreign_static("Kernel", "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4170 = 0
end
begin
    v4172 = __foreign_static("Process", "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4174 = 0
end
begin
    v4176 = __foreign_static("File", "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4178 = 0
end
begin
    v4180 = __foreign_static("IO", "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4182 = 0
end
begin
    v4184 = __foreign_static("Dir", "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4186 = 0
end
begin
    v4188 = __foreign_static("Object", "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4190 = 0
end
begin
    v4192 = __foreign_static("Object\\File", "fork", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4194 = 0
end
begin
    v4196 = __foreign("fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4198 = 0
end
begin
    v4200 = __foreign_send("rm", "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4202 = 0
end
begin
    v4204 = __foreign_send(nil, "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4206 = 0
end
begin
    v4208 = __foreign_send(1, "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4210 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4212 = __foreign_send(v7, "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4214 = 0
end
begin
    v8 = self
    v4216 = __foreign_send(self, "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4218 = 0
end
begin
    v9 = __const("Kernel")
    v4220 = __foreign_send(v9, "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4222 = 0
end
begin
    v10 = __const("Process")
    v4224 = __foreign_send(v10, "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4226 = 0
end
begin
    v11 = __const("File")
    v4228 = __foreign_send(v11, "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4230 = 0
end
begin
    v12 = __const("IO")
    v4232 = __foreign_send(v12, "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4234 = 0
end
begin
    v13 = Object
    v4236 = __foreign_send(v13, "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4238 = 0
end
begin
    v14 = __const("Object::File")
    v4240 = __foreign_send(v14, "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4242 = 0
end
begin
    v4244 = __foreign_static("Kernel", "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4246 = 0
end
begin
    v4248 = __foreign_static("Process", "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4250 = 0
end
begin
    v4252 = __foreign_static("File", "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4254 = 0
end
begin
    v4256 = __foreign_static("IO", "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4258 = 0
end
begin
    v4260 = __foreign_static("Dir", "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4262 = 0
end
begin
    v4264 = __foreign_static("Object", "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4266 = 0
end
begin
    v4268 = __foreign_static("Object\\File", "fork", "TERM", 1)
rescue StandardError, SystemStackError
    v4270 = 0
end
begin
    v4272 = __foreign("gets")
rescue StandardError, SystemStackError
    v4274 = 0
end
begin
    v4276 = __foreign_send("rm", "gets")
rescue StandardError, SystemStackError
    v4278 = 0
end
begin
    v4280 = __foreign_send(nil, "gets")
rescue StandardError, SystemStackError
    v4282 = 0
end
begin
    v4284 = __foreign_send(1, "gets")
rescue StandardError, SystemStackError
    v4286 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4288 = __foreign_send(v7, "gets")
rescue StandardError, SystemStackError
    v4290 = 0
end
begin
    v8 = self
    v4292 = __foreign_send(self, "gets")
rescue StandardError, SystemStackError
    v4294 = 0
end
begin
    v9 = __const("Kernel")
    v4296 = __foreign_send(v9, "gets")
rescue StandardError, SystemStackError
    v4298 = 0
end
begin
    v10 = __const("Process")
    v4300 = __foreign_send(v10, "gets")
rescue StandardError, SystemStackError
    v4302 = 0
end
begin
    v11 = __const("File")
    v4304 = __foreign_send(v11, "gets")
rescue StandardError, SystemStackError
    v4306 = 0
end
begin
    v12 = __const("IO")
    v4308 = __foreign_send(v12, "gets")
rescue StandardError, SystemStackError
    v4310 = 0
end
begin
    v13 = Object
    v4312 = __foreign_send(v13, "gets")
rescue StandardError, SystemStackError
    v4314 = 0
end
begin
    v14 = __const("Object::File")
    v4316 = __foreign_send(v14, "gets")
rescue StandardError, SystemStackError
    v4318 = 0
end
begin
    v4320 = __foreign_static("Kernel", "gets")
rescue StandardError, SystemStackError
    v4322 = 0
end
begin
    v4324 = __foreign_static("Process", "gets")
rescue StandardError, SystemStackError
    v4326 = 0
end
begin
    v4328 = __foreign_static("File", "gets")
rescue StandardError, SystemStackError
    v4330 = 0
end
begin
    v4332 = __foreign_static("IO", "gets")
rescue StandardError, SystemStackError
    v4334 = 0
end
begin
    v4336 = __foreign_static("Dir", "gets")
rescue StandardError, SystemStackError
    v4338 = 0
end
begin
    v4340 = __foreign_static("Object", "gets")
rescue StandardError, SystemStackError
    v4342 = 0
end
begin
    v4344 = __foreign_static("Object\\File", "gets")
rescue StandardError, SystemStackError
    v4346 = 0
end
begin
    v4348 = __foreign("gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4350 = 0
end
begin
    v4352 = __foreign_send("rm", "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4354 = 0
end
begin
    v4356 = __foreign_send(nil, "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4358 = 0
end
begin
    v4360 = __foreign_send(1, "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4362 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4364 = __foreign_send(v7, "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4366 = 0
end
begin
    v8 = self
    v4368 = __foreign_send(self, "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4370 = 0
end
begin
    v9 = __const("Kernel")
    v4372 = __foreign_send(v9, "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4374 = 0
end
begin
    v10 = __const("Process")
    v4376 = __foreign_send(v10, "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4378 = 0
end
begin
    v11 = __const("File")
    v4380 = __foreign_send(v11, "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4382 = 0
end
begin
    v12 = __const("IO")
    v4384 = __foreign_send(v12, "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4386 = 0
end
begin
    v13 = Object
    v4388 = __foreign_send(v13, "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4390 = 0
end
begin
    v14 = __const("Object::File")
    v4392 = __foreign_send(v14, "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4394 = 0
end
begin
    v4396 = __foreign_static("Kernel", "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4398 = 0
end
begin
    v4400 = __foreign_static("Process", "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4402 = 0
end
begin
    v4404 = __foreign_static("File", "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4406 = 0
end
begin
    v4408 = __foreign_static("IO", "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4410 = 0
end
begin
    v4412 = __foreign_static("Dir", "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4414 = 0
end
begin
    v4416 = __foreign_static("Object", "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4418 = 0
end
begin
    v4420 = __foreign_static("Object\\File", "gets", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4422 = 0
end
begin
    v4424 = __foreign("gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4426 = 0
end
begin
    v4428 = __foreign_send("rm", "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4430 = 0
end
begin
    v4432 = __foreign_send(nil, "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4434 = 0
end
begin
    v4436 = __foreign_send(1, "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4438 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4440 = __foreign_send(v7, "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4442 = 0
end
begin
    v8 = self
    v4444 = __foreign_send(self, "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4446 = 0
end
begin
    v9 = __const("Kernel")
    v4448 = __foreign_send(v9, "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4450 = 0
end
begin
    v10 = __const("Process")
    v4452 = __foreign_send(v10, "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4454 = 0
end
begin
    v11 = __const("File")
    v4456 = __foreign_send(v11, "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4458 = 0
end
begin
    v12 = __const("IO")
    v4460 = __foreign_send(v12, "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4462 = 0
end
begin
    v13 = Object
    v4464 = __foreign_send(v13, "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4466 = 0
end
begin
    v14 = __const("Object::File")
    v4468 = __foreign_send(v14, "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4470 = 0
end
begin
    v4472 = __foreign_static("Kernel", "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4474 = 0
end
begin
    v4476 = __foreign_static("Process", "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4478 = 0
end
begin
    v4480 = __foreign_static("File", "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4482 = 0
end
begin
    v4484 = __foreign_static("IO", "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4486 = 0
end
begin
    v4488 = __foreign_static("Dir", "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4490 = 0
end
begin
    v4492 = __foreign_static("Object", "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4494 = 0
end
begin
    v4496 = __foreign_static("Object\\File", "gets", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4498 = 0
end
begin
    v4500 = __foreign("gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4502 = 0
end
begin
    v4504 = __foreign_send("rm", "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4506 = 0
end
begin
    v4508 = __foreign_send(nil, "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4510 = 0
end
begin
    v4512 = __foreign_send(1, "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4514 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4516 = __foreign_send(v7, "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4518 = 0
end
begin
    v8 = self
    v4520 = __foreign_send(self, "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4522 = 0
end
begin
    v9 = __const("Kernel")
    v4524 = __foreign_send(v9, "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4526 = 0
end
begin
    v10 = __const("Process")
    v4528 = __foreign_send(v10, "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4530 = 0
end
begin
    v11 = __const("File")
    v4532 = __foreign_send(v11, "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4534 = 0
end
begin
    v12 = __const("IO")
    v4536 = __foreign_send(v12, "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4538 = 0
end
begin
    v13 = Object
    v4540 = __foreign_send(v13, "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4542 = 0
end
begin
    v14 = __const("Object::File")
    v4544 = __foreign_send(v14, "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4546 = 0
end
begin
    v4548 = __foreign_static("Kernel", "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4550 = 0
end
begin
    v4552 = __foreign_static("Process", "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4554 = 0
end
begin
    v4556 = __foreign_static("File", "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4558 = 0
end
begin
    v4560 = __foreign_static("IO", "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4562 = 0
end
begin
    v4564 = __foreign_static("Dir", "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4566 = 0
end
begin
    v4568 = __foreign_static("Object", "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4570 = 0
end
begin
    v4572 = __foreign_static("Object\\File", "gets", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4574 = 0
end
begin
    v4576 = __foreign("gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4578 = 0
end
begin
    v4580 = __foreign_send("rm", "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4582 = 0
end
begin
    v4584 = __foreign_send(nil, "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4586 = 0
end
begin
    v4588 = __foreign_send(1, "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4590 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4592 = __foreign_send(v7, "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4594 = 0
end
begin
    v8 = self
    v4596 = __foreign_send(self, "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4598 = 0
end
begin
    v9 = __const("Kernel")
    v4600 = __foreign_send(v9, "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4602 = 0
end
begin
    v10 = __const("Process")
    v4604 = __foreign_send(v10, "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4606 = 0
end
begin
    v11 = __const("File")
    v4608 = __foreign_send(v11, "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4610 = 0
end
begin
    v12 = __const("IO")
    v4612 = __foreign_send(v12, "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4614 = 0
end
begin
    v13 = Object
    v4616 = __foreign_send(v13, "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4618 = 0
end
begin
    v14 = __const("Object::File")
    v4620 = __foreign_send(v14, "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4622 = 0
end
begin
    v4624 = __foreign_static("Kernel", "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4626 = 0
end
begin
    v4628 = __foreign_static("Process", "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4630 = 0
end
begin
    v4632 = __foreign_static("File", "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4634 = 0
end
begin
    v4636 = __foreign_static("IO", "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4638 = 0
end
begin
    v4640 = __foreign_static("Dir", "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4642 = 0
end
begin
    v4644 = __foreign_static("Object", "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4646 = 0
end
begin
    v4648 = __foreign_static("Object\\File", "gets", "TERM", 1)
rescue StandardError, SystemStackError
    v4650 = 0
end
begin
    v4652 = __foreign("instance_eval")
rescue StandardError, SystemStackError
    v4654 = 0
end
begin
    v4656 = __foreign_send("rm", "instance_eval")
rescue StandardError, SystemStackError
    v4658 = 0
end
begin
    v4660 = __foreign_send(nil, "instance_eval")
rescue StandardError, SystemStackError
    v4662 = 0
end
begin
    v4664 = __foreign_send(1, "instance_eval")
rescue StandardError, SystemStackError
    v4666 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4668 = __foreign_send(v7, "instance_eval")
rescue StandardError, SystemStackError
    v4670 = 0
end
begin
    v8 = self
    v4672 = __foreign_send(self, "instance_eval")
rescue StandardError, SystemStackError
    v4674 = 0
end
begin
    v9 = __const("Kernel")
    v4676 = __foreign_send(v9, "instance_eval")
rescue StandardError, SystemStackError
    v4678 = 0
end
begin
    v10 = __const("Process")
    v4680 = __foreign_send(v10, "instance_eval")
rescue StandardError, SystemStackError
    v4682 = 0
end
begin
    v11 = __const("File")
    v4684 = __foreign_send(v11, "instance_eval")
rescue StandardError, SystemStackError
    v4686 = 0
end
begin
    v12 = __const("IO")
    v4688 = __foreign_send(v12, "instance_eval")
rescue StandardError, SystemStackError
    v4690 = 0
end
begin
    v13 = Object
    v4692 = __foreign_send(v13, "instance_eval")
rescue StandardError, SystemStackError
    v4694 = 0
end
begin
    v14 = __const("Object::File")
    v4696 = __foreign_send(v14, "instance_eval")
rescue StandardError, SystemStackError
    v4698 = 0
end
begin
    v4700 = __foreign_static("Kernel", "instance_eval")
rescue StandardError, SystemStackError
    v4702 = 0
end
begin
    v4704 = __foreign_static("Process", "instance_eval")
rescue StandardError, SystemStackError
    v4706 = 0
end
begin
    v4708 = __foreign_static("File", "instance_eval")
rescue StandardError, SystemStackError
    v4710 = 0
end
begin
    v4712 = __foreign_static("IO", "instance_eval")
rescue StandardError, SystemStackError
    v4714 = 0
end
begin
    v4716 = __foreign_static("Dir", "instance_eval")
rescue StandardError, SystemStackError
    v4718 = 0
end
begin
    v4720 = __foreign_static("Object", "instance_eval")
rescue StandardError, SystemStackError
    v4722 = 0
end
begin
    v4724 = __foreign_static("Object\\File", "instance_eval")
rescue StandardError, SystemStackError
    v4726 = 0
end
begin
    v4728 = __foreign("instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4730 = 0
end
begin
    v4732 = __foreign_send("rm", "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4734 = 0
end
begin
    v4736 = __foreign_send(nil, "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4738 = 0
end
begin
    v4740 = __foreign_send(1, "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4742 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4744 = __foreign_send(v7, "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4746 = 0
end
begin
    v8 = self
    v4748 = __foreign_send(self, "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4750 = 0
end
begin
    v9 = __const("Kernel")
    v4752 = __foreign_send(v9, "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4754 = 0
end
begin
    v10 = __const("Process")
    v4756 = __foreign_send(v10, "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4758 = 0
end
begin
    v11 = __const("File")
    v4760 = __foreign_send(v11, "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4762 = 0
end
begin
    v12 = __const("IO")
    v4764 = __foreign_send(v12, "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4766 = 0
end
begin
    v13 = Object
    v4768 = __foreign_send(v13, "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4770 = 0
end
begin
    v14 = __const("Object::File")
    v4772 = __foreign_send(v14, "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4774 = 0
end
begin
    v4776 = __foreign_static("Kernel", "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4778 = 0
end
begin
    v4780 = __foreign_static("Process", "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4782 = 0
end
begin
    v4784 = __foreign_static("File", "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4786 = 0
end
begin
    v4788 = __foreign_static("IO", "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4790 = 0
end
begin
    v4792 = __foreign_static("Dir", "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4794 = 0
end
begin
    v4796 = __foreign_static("Object", "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4798 = 0
end
begin
    v4800 = __foreign_static("Object\\File", "instance_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4802 = 0
end
begin
    v4804 = __foreign("instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4806 = 0
end
begin
    v4808 = __foreign_send("rm", "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4810 = 0
end
begin
    v4812 = __foreign_send(nil, "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4814 = 0
end
begin
    v4816 = __foreign_send(1, "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4818 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4820 = __foreign_send(v7, "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4822 = 0
end
begin
    v8 = self
    v4824 = __foreign_send(self, "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4826 = 0
end
begin
    v9 = __const("Kernel")
    v4828 = __foreign_send(v9, "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4830 = 0
end
begin
    v10 = __const("Process")
    v4832 = __foreign_send(v10, "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4834 = 0
end
begin
    v11 = __const("File")
    v4836 = __foreign_send(v11, "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4838 = 0
end
begin
    v12 = __const("IO")
    v4840 = __foreign_send(v12, "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4842 = 0
end
begin
    v13 = Object
    v4844 = __foreign_send(v13, "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4846 = 0
end
begin
    v14 = __const("Object::File")
    v4848 = __foreign_send(v14, "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4850 = 0
end
begin
    v4852 = __foreign_static("Kernel", "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4854 = 0
end
begin
    v4856 = __foreign_static("Process", "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4858 = 0
end
begin
    v4860 = __foreign_static("File", "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4862 = 0
end
begin
    v4864 = __foreign_static("IO", "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4866 = 0
end
begin
    v4868 = __foreign_static("Dir", "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4870 = 0
end
begin
    v4872 = __foreign_static("Object", "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4874 = 0
end
begin
    v4876 = __foreign_static("Object\\File", "instance_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4878 = 0
end
begin
    v4880 = __foreign("instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4882 = 0
end
begin
    v4884 = __foreign_send("rm", "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4886 = 0
end
begin
    v4888 = __foreign_send(nil, "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4890 = 0
end
begin
    v4892 = __foreign_send(1, "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4894 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4896 = __foreign_send(v7, "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4898 = 0
end
begin
    v8 = self
    v4900 = __foreign_send(self, "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4902 = 0
end
begin
    v9 = __const("Kernel")
    v4904 = __foreign_send(v9, "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4906 = 0
end
begin
    v10 = __const("Process")
    v4908 = __foreign_send(v10, "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4910 = 0
end
begin
    v11 = __const("File")
    v4912 = __foreign_send(v11, "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4914 = 0
end
begin
    v12 = __const("IO")
    v4916 = __foreign_send(v12, "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4918 = 0
end
begin
    v13 = Object
    v4920 = __foreign_send(v13, "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4922 = 0
end
begin
    v14 = __const("Object::File")
    v4924 = __foreign_send(v14, "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4926 = 0
end
begin
    v4928 = __foreign_static("Kernel", "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4930 = 0
end
begin
    v4932 = __foreign_static("Process", "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4934 = 0
end
begin
    v4936 = __foreign_static("File", "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4938 = 0
end
begin
    v4940 = __foreign_static("IO", "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4942 = 0
end
begin
    v4944 = __foreign_static("Dir", "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4946 = 0
end
begin
    v4948 = __foreign_static("Object", "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4950 = 0
end
begin
    v4952 = __foreign_static("Object\\File", "instance_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v4954 = 0
end
begin
    v4956 = __foreign("instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4958 = 0
end
begin
    v4960 = __foreign_send("rm", "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4962 = 0
end
begin
    v4964 = __foreign_send(nil, "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4966 = 0
end
begin
    v4968 = __foreign_send(1, "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4970 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v4972 = __foreign_send(v7, "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4974 = 0
end
begin
    v8 = self
    v4976 = __foreign_send(self, "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4978 = 0
end
begin
    v9 = __const("Kernel")
    v4980 = __foreign_send(v9, "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4982 = 0
end
begin
    v10 = __const("Process")
    v4984 = __foreign_send(v10, "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4986 = 0
end
begin
    v11 = __const("File")
    v4988 = __foreign_send(v11, "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4990 = 0
end
begin
    v12 = __const("IO")
    v4992 = __foreign_send(v12, "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4994 = 0
end
begin
    v13 = Object
    v4996 = __foreign_send(v13, "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v4998 = 0
end
begin
    v14 = __const("Object::File")
    v5000 = __foreign_send(v14, "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v5002 = 0
end
begin
    v5004 = __foreign_static("Kernel", "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v5006 = 0
end
begin
    v5008 = __foreign_static("Process", "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v5010 = 0
end
begin
    v5012 = __foreign_static("File", "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v5014 = 0
end
begin
    v5016 = __foreign_static("IO", "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v5018 = 0
end
begin
    v5020 = __foreign_static("Dir", "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v5022 = 0
end
begin
    v5024 = __foreign_static("Object", "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v5026 = 0
end
begin
    v5028 = __foreign_static("Object\\File", "instance_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v5030 = 0
end
begin
    v5032 = __foreign("instance_exec")
rescue StandardError, SystemStackError
    v5034 = 0
end
begin
    v5036 = __foreign_send("rm", "instance_exec")
rescue StandardError, SystemStackError
    v5038 = 0
end
begin
    v5040 = __foreign_send(nil, "instance_exec")
rescue StandardError, SystemStackError
    v5042 = 0
end
begin
    v5044 = __foreign_send(1, "instance_exec")
rescue StandardError, SystemStackError
    v5046 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5048 = __foreign_send(v7, "instance_exec")
rescue StandardError, SystemStackError
    v5050 = 0
end
begin
    v8 = self
    v5052 = __foreign_send(self, "instance_exec")
rescue StandardError, SystemStackError
    v5054 = 0
end
begin
    v9 = __const("Kernel")
    v5056 = __foreign_send(v9, "instance_exec")
rescue StandardError, SystemStackError
    v5058 = 0
end
begin
    v10 = __const("Process")
    v5060 = __foreign_send(v10, "instance_exec")
rescue StandardError, SystemStackError
    v5062 = 0
end
begin
    v11 = __const("File")
    v5064 = __foreign_send(v11, "instance_exec")
rescue StandardError, SystemStackError
    v5066 = 0
end
begin
    v12 = __const("IO")
    v5068 = __foreign_send(v12, "instance_exec")
rescue StandardError, SystemStackError
    v5070 = 0
end
begin
    v13 = Object
    v5072 = __foreign_send(v13, "instance_exec")
rescue StandardError, SystemStackError
    v5074 = 0
end
begin
    v14 = __const("Object::File")
    v5076 = __foreign_send(v14, "instance_exec")
rescue StandardError, SystemStackError
    v5078 = 0
end
begin
    v5080 = __foreign_static("Kernel", "instance_exec")
rescue StandardError, SystemStackError
    v5082 = 0
end
begin
    v5084 = __foreign_static("Process", "instance_exec")
rescue StandardError, SystemStackError
    v5086 = 0
end
begin
    v5088 = __foreign_static("File", "instance_exec")
rescue StandardError, SystemStackError
    v5090 = 0
end
begin
    v5092 = __foreign_static("IO", "instance_exec")
rescue StandardError, SystemStackError
    v5094 = 0
end
begin
    v5096 = __foreign_static("Dir", "instance_exec")
rescue StandardError, SystemStackError
    v5098 = 0
end
begin
    v5100 = __foreign_static("Object", "instance_exec")
rescue StandardError, SystemStackError
    v5102 = 0
end
begin
    v5104 = __foreign_static("Object\\File", "instance_exec")
rescue StandardError, SystemStackError
    v5106 = 0
end
begin
    v5108 = __foreign("instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5110 = 0
end
begin
    v5112 = __foreign_send("rm", "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5114 = 0
end
begin
    v5116 = __foreign_send(nil, "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5118 = 0
end
begin
    v5120 = __foreign_send(1, "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5122 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5124 = __foreign_send(v7, "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5126 = 0
end
begin
    v8 = self
    v5128 = __foreign_send(self, "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5130 = 0
end
begin
    v9 = __const("Kernel")
    v5132 = __foreign_send(v9, "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5134 = 0
end
begin
    v10 = __const("Process")
    v5136 = __foreign_send(v10, "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5138 = 0
end
begin
    v11 = __const("File")
    v5140 = __foreign_send(v11, "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5142 = 0
end
begin
    v12 = __const("IO")
    v5144 = __foreign_send(v12, "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5146 = 0
end
begin
    v13 = Object
    v5148 = __foreign_send(v13, "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5150 = 0
end
begin
    v14 = __const("Object::File")
    v5152 = __foreign_send(v14, "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5154 = 0
end
begin
    v5156 = __foreign_static("Kernel", "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5158 = 0
end
begin
    v5160 = __foreign_static("Process", "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5162 = 0
end
begin
    v5164 = __foreign_static("File", "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5166 = 0
end
begin
    v5168 = __foreign_static("IO", "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5170 = 0
end
begin
    v5172 = __foreign_static("Dir", "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5174 = 0
end
begin
    v5176 = __foreign_static("Object", "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5178 = 0
end
begin
    v5180 = __foreign_static("Object\\File", "instance_exec", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5182 = 0
end
begin
    v5184 = __foreign("instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5186 = 0
end
begin
    v5188 = __foreign_send("rm", "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5190 = 0
end
begin
    v5192 = __foreign_send(nil, "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5194 = 0
end
begin
    v5196 = __foreign_send(1, "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5198 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5200 = __foreign_send(v7, "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5202 = 0
end
begin
    v8 = self
    v5204 = __foreign_send(self, "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5206 = 0
end
begin
    v9 = __const("Kernel")
    v5208 = __foreign_send(v9, "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5210 = 0
end
begin
    v10 = __const("Process")
    v5212 = __foreign_send(v10, "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5214 = 0
end
begin
    v11 = __const("File")
    v5216 = __foreign_send(v11, "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5218 = 0
end
begin
    v12 = __const("IO")
    v5220 = __foreign_send(v12, "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5222 = 0
end
begin
    v13 = Object
    v5224 = __foreign_send(v13, "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5226 = 0
end
begin
    v14 = __const("Object::File")
    v5228 = __foreign_send(v14, "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5230 = 0
end
begin
    v5232 = __foreign_static("Kernel", "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5234 = 0
end
begin
    v5236 = __foreign_static("Process", "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5238 = 0
end
begin
    v5240 = __foreign_static("File", "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5242 = 0
end
begin
    v5244 = __foreign_static("IO", "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5246 = 0
end
begin
    v5248 = __foreign_static("Dir", "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5250 = 0
end
begin
    v5252 = __foreign_static("Object", "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5254 = 0
end
begin
    v5256 = __foreign_static("Object\\File", "instance_exec", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5258 = 0
end
begin
    v5260 = __foreign("instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5262 = 0
end
begin
    v5264 = __foreign_send("rm", "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5266 = 0
end
begin
    v5268 = __foreign_send(nil, "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5270 = 0
end
begin
    v5272 = __foreign_send(1, "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5274 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5276 = __foreign_send(v7, "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5278 = 0
end
begin
    v8 = self
    v5280 = __foreign_send(self, "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5282 = 0
end
begin
    v9 = __const("Kernel")
    v5284 = __foreign_send(v9, "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5286 = 0
end
begin
    v10 = __const("Process")
    v5288 = __foreign_send(v10, "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5290 = 0
end
begin
    v11 = __const("File")
    v5292 = __foreign_send(v11, "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5294 = 0
end
begin
    v12 = __const("IO")
    v5296 = __foreign_send(v12, "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5298 = 0
end
begin
    v13 = Object
    v5300 = __foreign_send(v13, "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5302 = 0
end
begin
    v14 = __const("Object::File")
    v5304 = __foreign_send(v14, "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5306 = 0
end
begin
    v5308 = __foreign_static("Kernel", "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5310 = 0
end
begin
    v5312 = __foreign_static("Process", "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5314 = 0
end
begin
    v5316 = __foreign_static("File", "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5318 = 0
end
begin
    v5320 = __foreign_static("IO", "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5322 = 0
end
begin
    v5324 = __foreign_static("Dir", "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5326 = 0
end
begin
    v5328 = __foreign_static("Object", "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5330 = 0
end
begin
    v5332 = __foreign_static("Object\\File", "instance_exec", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5334 = 0
end
begin
    v5336 = __foreign("instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5338 = 0
end
begin
    v5340 = __foreign_send("rm", "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5342 = 0
end
begin
    v5344 = __foreign_send(nil, "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5346 = 0
end
begin
    v5348 = __foreign_send(1, "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5350 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5352 = __foreign_send(v7, "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5354 = 0
end
begin
    v8 = self
    v5356 = __foreign_send(self, "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5358 = 0
end
begin
    v9 = __const("Kernel")
    v5360 = __foreign_send(v9, "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5362 = 0
end
begin
    v10 = __const("Process")
    v5364 = __foreign_send(v10, "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5366 = 0
end
begin
    v11 = __const("File")
    v5368 = __foreign_send(v11, "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5370 = 0
end
begin
    v12 = __const("IO")
    v5372 = __foreign_send(v12, "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5374 = 0
end
begin
    v13 = Object
    v5376 = __foreign_send(v13, "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5378 = 0
end
begin
    v14 = __const("Object::File")
    v5380 = __foreign_send(v14, "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5382 = 0
end
begin
    v5384 = __foreign_static("Kernel", "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5386 = 0
end
begin
    v5388 = __foreign_static("Process", "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5390 = 0
end
begin
    v5392 = __foreign_static("File", "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5394 = 0
end
begin
    v5396 = __foreign_static("IO", "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5398 = 0
end
begin
    v5400 = __foreign_static("Dir", "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5402 = 0
end
begin
    v5404 = __foreign_static("Object", "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5406 = 0
end
begin
    v5408 = __foreign_static("Object\\File", "instance_exec", "TERM", 1)
rescue StandardError, SystemStackError
    v5410 = 0
end
begin
    v5412 = __foreign("load")
rescue StandardError, SystemStackError
    v5414 = 0
end
begin
    v5416 = __foreign_send("rm", "load")
rescue StandardError, SystemStackError
    v5418 = 0
end
begin
    v5420 = __foreign_send(nil, "load")
rescue StandardError, SystemStackError
    v5422 = 0
end
begin
    v5424 = __foreign_send(1, "load")
rescue StandardError, SystemStackError
    v5426 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5428 = __foreign_send(v7, "load")
rescue StandardError, SystemStackError
    v5430 = 0
end
begin
    v8 = self
    v5432 = __foreign_send(self, "load")
rescue StandardError, SystemStackError
    v5434 = 0
end
begin
    v9 = __const("Kernel")
    v5436 = __foreign_send(v9, "load")
rescue StandardError, SystemStackError
    v5438 = 0
end
begin
    v10 = __const("Process")
    v5440 = __foreign_send(v10, "load")
rescue StandardError, SystemStackError
    v5442 = 0
end
begin
    v11 = __const("File")
    v5444 = __foreign_send(v11, "load")
rescue StandardError, SystemStackError
    v5446 = 0
end
begin
    v12 = __const("IO")
    v5448 = __foreign_send(v12, "load")
rescue StandardError, SystemStackError
    v5450 = 0
end
begin
    v13 = Object
    v5452 = __foreign_send(v13, "load")
rescue StandardError, SystemStackError
    v5454 = 0
end
begin
    v14 = __const("Object::File")
    v5456 = __foreign_send(v14, "load")
rescue StandardError, SystemStackError
    v5458 = 0
end
begin
    v5460 = __foreign_static("Kernel", "load")
rescue StandardError, SystemStackError
    v5462 = 0
end
begin
    v5464 = __foreign_static("Process", "load")
rescue StandardError, SystemStackError
    v5466 = 0
end
begin
    v5468 = __foreign_static("File", "load")
rescue StandardError, SystemStackError
    v5470 = 0
end
begin
    v5472 = __foreign_static("IO", "load")
rescue StandardError, SystemStackError
    v5474 = 0
end
begin
    v5476 = __foreign_static("Dir", "load")
rescue StandardError, SystemStackError
    v5478 = 0
end
begin
    v5480 = __foreign_static("Object", "load")
rescue StandardError, SystemStackError
    v5482 = 0
end
begin
    v5484 = __foreign_static("Object\\File", "load")
rescue StandardError, SystemStackError
    v5486 = 0
end
begin
    v5488 = __foreign("load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5490 = 0
end
begin
    v5492 = __foreign_send("rm", "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5494 = 0
end
begin
    v5496 = __foreign_send(nil, "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5498 = 0
end
begin
    v5500 = __foreign_send(1, "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5502 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5504 = __foreign_send(v7, "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5506 = 0
end
begin
    v8 = self
    v5508 = __foreign_send(self, "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5510 = 0
end
begin
    v9 = __const("Kernel")
    v5512 = __foreign_send(v9, "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5514 = 0
end
begin
    v10 = __const("Process")
    v5516 = __foreign_send(v10, "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5518 = 0
end
begin
    v11 = __const("File")
    v5520 = __foreign_send(v11, "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5522 = 0
end
begin
    v12 = __const("IO")
    v5524 = __foreign_send(v12, "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5526 = 0
end
begin
    v13 = Object
    v5528 = __foreign_send(v13, "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5530 = 0
end
begin
    v14 = __const("Object::File")
    v5532 = __foreign_send(v14, "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5534 = 0
end
begin
    v5536 = __foreign_static("Kernel", "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5538 = 0
end
begin
    v5540 = __foreign_static("Process", "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5542 = 0
end
begin
    v5544 = __foreign_static("File", "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5546 = 0
end
begin
    v5548 = __foreign_static("IO", "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5550 = 0
end
begin
    v5552 = __foreign_static("Dir", "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5554 = 0
end
begin
    v5556 = __foreign_static("Object", "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5558 = 0
end
begin
    v5560 = __foreign_static("Object\\File", "load", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5562 = 0
end
begin
    v5564 = __foreign("load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5566 = 0
end
begin
    v5568 = __foreign_send("rm", "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5570 = 0
end
begin
    v5572 = __foreign_send(nil, "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5574 = 0
end
begin
    v5576 = __foreign_send(1, "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5578 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5580 = __foreign_send(v7, "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5582 = 0
end
begin
    v8 = self
    v5584 = __foreign_send(self, "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5586 = 0
end
begin
    v9 = __const("Kernel")
    v5588 = __foreign_send(v9, "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5590 = 0
end
begin
    v10 = __const("Process")
    v5592 = __foreign_send(v10, "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5594 = 0
end
begin
    v11 = __const("File")
    v5596 = __foreign_send(v11, "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5598 = 0
end
begin
    v12 = __const("IO")
    v5600 = __foreign_send(v12, "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5602 = 0
end
begin
    v13 = Object
    v5604 = __foreign_send(v13, "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5606 = 0
end
begin
    v14 = __const("Object::File")
    v5608 = __foreign_send(v14, "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5610 = 0
end
begin
    v5612 = __foreign_static("Kernel", "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5614 = 0
end
begin
    v5616 = __foreign_static("Process", "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5618 = 0
end
begin
    v5620 = __foreign_static("File", "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5622 = 0
end
begin
    v5624 = __foreign_static("IO", "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5626 = 0
end
begin
    v5628 = __foreign_static("Dir", "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5630 = 0
end
begin
    v5632 = __foreign_static("Object", "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5634 = 0
end
begin
    v5636 = __foreign_static("Object\\File", "load", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5638 = 0
end
begin
    v5640 = __foreign("load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5642 = 0
end
begin
    v5644 = __foreign_send("rm", "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5646 = 0
end
begin
    v5648 = __foreign_send(nil, "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5650 = 0
end
begin
    v5652 = __foreign_send(1, "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5654 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5656 = __foreign_send(v7, "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5658 = 0
end
begin
    v8 = self
    v5660 = __foreign_send(self, "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5662 = 0
end
begin
    v9 = __const("Kernel")
    v5664 = __foreign_send(v9, "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5666 = 0
end
begin
    v10 = __const("Process")
    v5668 = __foreign_send(v10, "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5670 = 0
end
begin
    v11 = __const("File")
    v5672 = __foreign_send(v11, "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5674 = 0
end
begin
    v12 = __const("IO")
    v5676 = __foreign_send(v12, "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5678 = 0
end
begin
    v13 = Object
    v5680 = __foreign_send(v13, "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5682 = 0
end
begin
    v14 = __const("Object::File")
    v5684 = __foreign_send(v14, "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5686 = 0
end
begin
    v5688 = __foreign_static("Kernel", "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5690 = 0
end
begin
    v5692 = __foreign_static("Process", "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5694 = 0
end
begin
    v5696 = __foreign_static("File", "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5698 = 0
end
begin
    v5700 = __foreign_static("IO", "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5702 = 0
end
begin
    v5704 = __foreign_static("Dir", "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5706 = 0
end
begin
    v5708 = __foreign_static("Object", "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5710 = 0
end
begin
    v5712 = __foreign_static("Object\\File", "load", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5714 = 0
end
begin
    v5716 = __foreign("load", "TERM", 1)
rescue StandardError, SystemStackError
    v5718 = 0
end
begin
    v5720 = __foreign_send("rm", "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5722 = 0
end
begin
    v5724 = __foreign_send(nil, "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5726 = 0
end
begin
    v5728 = __foreign_send(1, "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5730 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5732 = __foreign_send(v7, "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5734 = 0
end
begin
    v8 = self
    v5736 = __foreign_send(self, "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5738 = 0
end
begin
    v9 = __const("Kernel")
    v5740 = __foreign_send(v9, "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5742 = 0
end
begin
    v10 = __const("Process")
    v5744 = __foreign_send(v10, "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5746 = 0
end
begin
    v11 = __const("File")
    v5748 = __foreign_send(v11, "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5750 = 0
end
begin
    v12 = __const("IO")
    v5752 = __foreign_send(v12, "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5754 = 0
end
begin
    v13 = Object
    v5756 = __foreign_send(v13, "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5758 = 0
end
begin
    v14 = __const("Object::File")
    v5760 = __foreign_send(v14, "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5762 = 0
end
begin
    v5764 = __foreign_static("Kernel", "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5766 = 0
end
begin
    v5768 = __foreign_static("Process", "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5770 = 0
end
begin
    v5772 = __foreign_static("File", "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5774 = 0
end
begin
    v5776 = __foreign_static("IO", "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5778 = 0
end
begin
    v5780 = __foreign_static("Dir", "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5782 = 0
end
begin
    v5784 = __foreign_static("Object", "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5786 = 0
end
begin
    v5788 = __foreign_static("Object\\File", "load", "TERM", 1)
rescue StandardError, SystemStackError
    v5790 = 0
end
begin
    v5792 = __foreign("loop")
rescue StandardError, SystemStackError
    v5794 = 0
end
begin
    v5796 = __foreign_send("rm", "loop")
rescue StandardError, SystemStackError
    v5798 = 0
end
begin
    v5800 = __foreign_send(nil, "loop")
rescue StandardError, SystemStackError
    v5802 = 0
end
begin
    v5804 = __foreign_send(1, "loop")
rescue StandardError, SystemStackError
    v5806 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5808 = __foreign_send(v7, "loop")
rescue StandardError, SystemStackError
    v5810 = 0
end
begin
    v8 = self
    v5812 = __foreign_send(self, "loop")
rescue StandardError, SystemStackError
    v5814 = 0
end
begin
    v9 = __const("Kernel")
    v5816 = __foreign_send(v9, "loop")
rescue StandardError, SystemStackError
    v5818 = 0
end
begin
    v10 = __const("Process")
    v5820 = __foreign_send(v10, "loop")
rescue StandardError, SystemStackError
    v5822 = 0
end
begin
    v11 = __const("File")
    v5824 = __foreign_send(v11, "loop")
rescue StandardError, SystemStackError
    v5826 = 0
end
begin
    v12 = __const("IO")
    v5828 = __foreign_send(v12, "loop")
rescue StandardError, SystemStackError
    v5830 = 0
end
begin
    v13 = Object
    v5832 = __foreign_send(v13, "loop")
rescue StandardError, SystemStackError
    v5834 = 0
end
begin
    v14 = __const("Object::File")
    v5836 = __foreign_send(v14, "loop")
rescue StandardError, SystemStackError
    v5838 = 0
end
begin
    v5840 = __foreign_static("Kernel", "loop")
rescue StandardError, SystemStackError
    v5842 = 0
end
begin
    v5844 = __foreign_static("Process", "loop")
rescue StandardError, SystemStackError
    v5846 = 0
end
begin
    v5848 = __foreign_static("File", "loop")
rescue StandardError, SystemStackError
    v5850 = 0
end
begin
    v5852 = __foreign_static("IO", "loop")
rescue StandardError, SystemStackError
    v5854 = 0
end
begin
    v5856 = __foreign_static("Dir", "loop")
rescue StandardError, SystemStackError
    v5858 = 0
end
begin
    v5860 = __foreign_static("Object", "loop")
rescue StandardError, SystemStackError
    v5862 = 0
end
begin
    v5864 = __foreign_static("Object\\File", "loop")
rescue StandardError, SystemStackError
    v5866 = 0
end
begin
    v5868 = __foreign("loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5870 = 0
end
begin
    v5872 = __foreign_send("rm", "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5874 = 0
end
begin
    v5876 = __foreign_send(nil, "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5878 = 0
end
begin
    v5880 = __foreign_send(1, "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5882 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5884 = __foreign_send(v7, "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5886 = 0
end
begin
    v8 = self
    v5888 = __foreign_send(self, "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5890 = 0
end
begin
    v9 = __const("Kernel")
    v5892 = __foreign_send(v9, "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5894 = 0
end
begin
    v10 = __const("Process")
    v5896 = __foreign_send(v10, "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5898 = 0
end
begin
    v11 = __const("File")
    v5900 = __foreign_send(v11, "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5902 = 0
end
begin
    v12 = __const("IO")
    v5904 = __foreign_send(v12, "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5906 = 0
end
begin
    v13 = Object
    v5908 = __foreign_send(v13, "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5910 = 0
end
begin
    v14 = __const("Object::File")
    v5912 = __foreign_send(v14, "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5914 = 0
end
begin
    v5916 = __foreign_static("Kernel", "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5918 = 0
end
begin
    v5920 = __foreign_static("Process", "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5922 = 0
end
begin
    v5924 = __foreign_static("File", "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5926 = 0
end
begin
    v5928 = __foreign_static("IO", "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5930 = 0
end
begin
    v5932 = __foreign_static("Dir", "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5934 = 0
end
begin
    v5936 = __foreign_static("Object", "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5938 = 0
end
begin
    v5940 = __foreign_static("Object\\File", "loop", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5942 = 0
end
begin
    v5944 = __foreign("loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5946 = 0
end
begin
    v5948 = __foreign_send("rm", "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5950 = 0
end
begin
    v5952 = __foreign_send(nil, "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5954 = 0
end
begin
    v5956 = __foreign_send(1, "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5958 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v5960 = __foreign_send(v7, "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5962 = 0
end
begin
    v8 = self
    v5964 = __foreign_send(self, "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5966 = 0
end
begin
    v9 = __const("Kernel")
    v5968 = __foreign_send(v9, "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5970 = 0
end
begin
    v10 = __const("Process")
    v5972 = __foreign_send(v10, "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5974 = 0
end
begin
    v11 = __const("File")
    v5976 = __foreign_send(v11, "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5978 = 0
end
begin
    v12 = __const("IO")
    v5980 = __foreign_send(v12, "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5982 = 0
end
begin
    v13 = Object
    v5984 = __foreign_send(v13, "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5986 = 0
end
begin
    v14 = __const("Object::File")
    v5988 = __foreign_send(v14, "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5990 = 0
end
begin
    v5992 = __foreign_static("Kernel", "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5994 = 0
end
begin
    v5996 = __foreign_static("Process", "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v5998 = 0
end
begin
    v6000 = __foreign_static("File", "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6002 = 0
end
begin
    v6004 = __foreign_static("IO", "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6006 = 0
end
begin
    v6008 = __foreign_static("Dir", "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6010 = 0
end
begin
    v6012 = __foreign_static("Object", "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6014 = 0
end
begin
    v6016 = __foreign_static("Object\\File", "loop", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6018 = 0
end
begin
    v6020 = __foreign("loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6022 = 0
end
begin
    v6024 = __foreign_send("rm", "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6026 = 0
end
begin
    v6028 = __foreign_send(nil, "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6030 = 0
end
begin
    v6032 = __foreign_send(1, "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6034 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6036 = __foreign_send(v7, "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6038 = 0
end
begin
    v8 = self
    v6040 = __foreign_send(self, "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6042 = 0
end
begin
    v9 = __const("Kernel")
    v6044 = __foreign_send(v9, "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6046 = 0
end
begin
    v10 = __const("Process")
    v6048 = __foreign_send(v10, "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6050 = 0
end
begin
    v11 = __const("File")
    v6052 = __foreign_send(v11, "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6054 = 0
end
begin
    v12 = __const("IO")
    v6056 = __foreign_send(v12, "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6058 = 0
end
begin
    v13 = Object
    v6060 = __foreign_send(v13, "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6062 = 0
end
begin
    v14 = __const("Object::File")
    v6064 = __foreign_send(v14, "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6066 = 0
end
begin
    v6068 = __foreign_static("Kernel", "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6070 = 0
end
begin
    v6072 = __foreign_static("Process", "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6074 = 0
end
begin
    v6076 = __foreign_static("File", "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6078 = 0
end
begin
    v6080 = __foreign_static("IO", "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6082 = 0
end
begin
    v6084 = __foreign_static("Dir", "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6086 = 0
end
begin
    v6088 = __foreign_static("Object", "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6090 = 0
end
begin
    v6092 = __foreign_static("Object\\File", "loop", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6094 = 0
end
begin
    v6096 = __foreign("loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6098 = 0
end
begin
    v6100 = __foreign_send("rm", "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6102 = 0
end
begin
    v6104 = __foreign_send(nil, "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6106 = 0
end
begin
    v6108 = __foreign_send(1, "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6110 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6112 = __foreign_send(v7, "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6114 = 0
end
begin
    v8 = self
    v6116 = __foreign_send(self, "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6118 = 0
end
begin
    v9 = __const("Kernel")
    v6120 = __foreign_send(v9, "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6122 = 0
end
begin
    v10 = __const("Process")
    v6124 = __foreign_send(v10, "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6126 = 0
end
begin
    v11 = __const("File")
    v6128 = __foreign_send(v11, "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6130 = 0
end
begin
    v12 = __const("IO")
    v6132 = __foreign_send(v12, "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6134 = 0
end
begin
    v13 = Object
    v6136 = __foreign_send(v13, "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6138 = 0
end
begin
    v14 = __const("Object::File")
    v6140 = __foreign_send(v14, "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6142 = 0
end
begin
    v6144 = __foreign_static("Kernel", "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6146 = 0
end
begin
    v6148 = __foreign_static("Process", "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6150 = 0
end
begin
    v6152 = __foreign_static("File", "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6154 = 0
end
begin
    v6156 = __foreign_static("IO", "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6158 = 0
end
begin
    v6160 = __foreign_static("Dir", "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6162 = 0
end
begin
    v6164 = __foreign_static("Object", "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6166 = 0
end
begin
    v6168 = __foreign_static("Object\\File", "loop", "TERM", 1)
rescue StandardError, SystemStackError
    v6170 = 0
end
begin
    v6172 = __foreign("module_eval")
rescue StandardError, SystemStackError
    v6174 = 0
end
begin
    v6176 = __foreign_send("rm", "module_eval")
rescue StandardError, SystemStackError
    v6178 = 0
end
begin
    v6180 = __foreign_send(nil, "module_eval")
rescue StandardError, SystemStackError
    v6182 = 0
end
begin
    v6184 = __foreign_send(1, "module_eval")
rescue StandardError, SystemStackError
    v6186 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6188 = __foreign_send(v7, "module_eval")
rescue StandardError, SystemStackError
    v6190 = 0
end
begin
    v8 = self
    v6192 = __foreign_send(self, "module_eval")
rescue StandardError, SystemStackError
    v6194 = 0
end
begin
    v9 = __const("Kernel")
    v6196 = __foreign_send(v9, "module_eval")
rescue StandardError, SystemStackError
    v6198 = 0
end
begin
    v10 = __const("Process")
    v6200 = __foreign_send(v10, "module_eval")
rescue StandardError, SystemStackError
    v6202 = 0
end
begin
    v11 = __const("File")
    v6204 = __foreign_send(v11, "module_eval")
rescue StandardError, SystemStackError
    v6206 = 0
end
begin
    v12 = __const("IO")
    v6208 = __foreign_send(v12, "module_eval")
rescue StandardError, SystemStackError
    v6210 = 0
end
begin
    v13 = Object
    v6212 = __foreign_send(v13, "module_eval")
rescue StandardError, SystemStackError
    v6214 = 0
end
begin
    v14 = __const("Object::File")
    v6216 = __foreign_send(v14, "module_eval")
rescue StandardError, SystemStackError
    v6218 = 0
end
begin
    v6220 = __foreign_static("Kernel", "module_eval")
rescue StandardError, SystemStackError
    v6222 = 0
end
begin
    v6224 = __foreign_static("Process", "module_eval")
rescue StandardError, SystemStackError
    v6226 = 0
end
begin
    v6228 = __foreign_static("File", "module_eval")
rescue StandardError, SystemStackError
    v6230 = 0
end
begin
    v6232 = __foreign_static("IO", "module_eval")
rescue StandardError, SystemStackError
    v6234 = 0
end
begin
    v6236 = __foreign_static("Dir", "module_eval")
rescue StandardError, SystemStackError
    v6238 = 0
end
begin
    v6240 = __foreign_static("Object", "module_eval")
rescue StandardError, SystemStackError
    v6242 = 0
end
begin
    v6244 = __foreign_static("Object\\File", "module_eval")
rescue StandardError, SystemStackError
    v6246 = 0
end
begin
    v6248 = __foreign("module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6250 = 0
end
begin
    v6252 = __foreign_send("rm", "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6254 = 0
end
begin
    v6256 = __foreign_send(nil, "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6258 = 0
end
begin
    v6260 = __foreign_send(1, "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6262 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6264 = __foreign_send(v7, "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6266 = 0
end
begin
    v8 = self
    v6268 = __foreign_send(self, "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6270 = 0
end
begin
    v9 = __const("Kernel")
    v6272 = __foreign_send(v9, "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6274 = 0
end
begin
    v10 = __const("Process")
    v6276 = __foreign_send(v10, "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6278 = 0
end
begin
    v11 = __const("File")
    v6280 = __foreign_send(v11, "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6282 = 0
end
begin
    v12 = __const("IO")
    v6284 = __foreign_send(v12, "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6286 = 0
end
begin
    v13 = Object
    v6288 = __foreign_send(v13, "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6290 = 0
end
begin
    v14 = __const("Object::File")
    v6292 = __foreign_send(v14, "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6294 = 0
end
begin
    v6296 = __foreign_static("Kernel", "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6298 = 0
end
begin
    v6300 = __foreign_static("Process", "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6302 = 0
end
begin
    v6304 = __foreign_static("File", "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6306 = 0
end
begin
    v6308 = __foreign_static("IO", "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6310 = 0
end
begin
    v6312 = __foreign_static("Dir", "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6314 = 0
end
begin
    v6316 = __foreign_static("Object", "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6318 = 0
end
begin
    v6320 = __foreign_static("Object\\File", "module_eval", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6322 = 0
end
begin
    v6324 = __foreign("module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6326 = 0
end
begin
    v6328 = __foreign_send("rm", "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6330 = 0
end
begin
    v6332 = __foreign_send(nil, "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6334 = 0
end
begin
    v6336 = __foreign_send(1, "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6338 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6340 = __foreign_send(v7, "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6342 = 0
end
begin
    v8 = self
    v6344 = __foreign_send(self, "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6346 = 0
end
begin
    v9 = __const("Kernel")
    v6348 = __foreign_send(v9, "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6350 = 0
end
begin
    v10 = __const("Process")
    v6352 = __foreign_send(v10, "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6354 = 0
end
begin
    v11 = __const("File")
    v6356 = __foreign_send(v11, "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6358 = 0
end
begin
    v12 = __const("IO")
    v6360 = __foreign_send(v12, "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6362 = 0
end
begin
    v13 = Object
    v6364 = __foreign_send(v13, "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6366 = 0
end
begin
    v14 = __const("Object::File")
    v6368 = __foreign_send(v14, "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6370 = 0
end
begin
    v6372 = __foreign_static("Kernel", "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6374 = 0
end
begin
    v6376 = __foreign_static("Process", "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6378 = 0
end
begin
    v6380 = __foreign_static("File", "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6382 = 0
end
begin
    v6384 = __foreign_static("IO", "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6386 = 0
end
begin
    v6388 = __foreign_static("Dir", "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6390 = 0
end
begin
    v6392 = __foreign_static("Object", "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6394 = 0
end
begin
    v6396 = __foreign_static("Object\\File", "module_eval", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6398 = 0
end
begin
    v6400 = __foreign("module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6402 = 0
end
begin
    v6404 = __foreign_send("rm", "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6406 = 0
end
begin
    v6408 = __foreign_send(nil, "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6410 = 0
end
begin
    v6412 = __foreign_send(1, "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6414 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6416 = __foreign_send(v7, "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6418 = 0
end
begin
    v8 = self
    v6420 = __foreign_send(self, "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6422 = 0
end
begin
    v9 = __const("Kernel")
    v6424 = __foreign_send(v9, "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6426 = 0
end
begin
    v10 = __const("Process")
    v6428 = __foreign_send(v10, "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6430 = 0
end
begin
    v11 = __const("File")
    v6432 = __foreign_send(v11, "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6434 = 0
end
begin
    v12 = __const("IO")
    v6436 = __foreign_send(v12, "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6438 = 0
end
begin
    v13 = Object
    v6440 = __foreign_send(v13, "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6442 = 0
end
begin
    v14 = __const("Object::File")
    v6444 = __foreign_send(v14, "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6446 = 0
end
begin
    v6448 = __foreign_static("Kernel", "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6450 = 0
end
begin
    v6452 = __foreign_static("Process", "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6454 = 0
end
begin
    v6456 = __foreign_static("File", "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6458 = 0
end
begin
    v6460 = __foreign_static("IO", "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6462 = 0
end
begin
    v6464 = __foreign_static("Dir", "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6466 = 0
end
begin
    v6468 = __foreign_static("Object", "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6470 = 0
end
begin
    v6472 = __foreign_static("Object\\File", "module_eval", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6474 = 0
end
begin
    v6476 = __foreign("module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6478 = 0
end
begin
    v6480 = __foreign_send("rm", "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6482 = 0
end
begin
    v6484 = __foreign_send(nil, "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6486 = 0
end
begin
    v6488 = __foreign_send(1, "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6490 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6492 = __foreign_send(v7, "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6494 = 0
end
begin
    v8 = self
    v6496 = __foreign_send(self, "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6498 = 0
end
begin
    v9 = __const("Kernel")
    v6500 = __foreign_send(v9, "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6502 = 0
end
begin
    v10 = __const("Process")
    v6504 = __foreign_send(v10, "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6506 = 0
end
begin
    v11 = __const("File")
    v6508 = __foreign_send(v11, "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6510 = 0
end
begin
    v12 = __const("IO")
    v6512 = __foreign_send(v12, "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6514 = 0
end
begin
    v13 = Object
    v6516 = __foreign_send(v13, "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6518 = 0
end
begin
    v14 = __const("Object::File")
    v6520 = __foreign_send(v14, "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6522 = 0
end
begin
    v6524 = __foreign_static("Kernel", "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6526 = 0
end
begin
    v6528 = __foreign_static("Process", "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6530 = 0
end
begin
    v6532 = __foreign_static("File", "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6534 = 0
end
begin
    v6536 = __foreign_static("IO", "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6538 = 0
end
begin
    v6540 = __foreign_static("Dir", "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6542 = 0
end
begin
    v6544 = __foreign_static("Object", "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6546 = 0
end
begin
    v6548 = __foreign_static("Object\\File", "module_eval", "TERM", 1)
rescue StandardError, SystemStackError
    v6550 = 0
end
begin
    v6552 = __foreign("open")
rescue StandardError, SystemStackError
    v6554 = 0
end
begin
    v6556 = __foreign_send("rm", "open")
rescue StandardError, SystemStackError
    v6558 = 0
end
begin
    v6560 = __foreign_send(nil, "open")
rescue StandardError, SystemStackError
    v6562 = 0
end
begin
    v6564 = __foreign_send(1, "open")
rescue StandardError, SystemStackError
    v6566 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6568 = __foreign_send(v7, "open")
rescue StandardError, SystemStackError
    v6570 = 0
end
begin
    v8 = self
    v6572 = __foreign_send(self, "open")
rescue StandardError, SystemStackError
    v6574 = 0
end
begin
    v9 = __const("Kernel")
    v6576 = __foreign_send(v9, "open")
rescue StandardError, SystemStackError
    v6578 = 0
end
begin
    v10 = __const("Process")
    v6580 = __foreign_send(v10, "open")
rescue StandardError, SystemStackError
    v6582 = 0
end
begin
    v11 = __const("File")
    v6584 = __foreign_send(v11, "open")
rescue StandardError, SystemStackError
    v6586 = 0
end
begin
    v12 = __const("IO")
    v6588 = __foreign_send(v12, "open")
rescue StandardError, SystemStackError
    v6590 = 0
end
begin
    v13 = Object
    v6592 = __foreign_send(v13, "open")
rescue StandardError, SystemStackError
    v6594 = 0
end
begin
    v14 = __const("Object::File")
    v6596 = __foreign_send(v14, "open")
rescue StandardError, SystemStackError
    v6598 = 0
end
begin
    v6600 = __foreign_static("Kernel", "open")
rescue StandardError, SystemStackError
    v6602 = 0
end
begin
    v6604 = __foreign_static("Process", "open")
rescue StandardError, SystemStackError
    v6606 = 0
end
begin
    v6608 = __foreign_static("File", "open")
rescue StandardError, SystemStackError
    v6610 = 0
end
begin
    v6612 = __foreign_static("IO", "open")
rescue StandardError, SystemStackError
    v6614 = 0
end
begin
    v6616 = __foreign_static("Dir", "open")
rescue StandardError, SystemStackError
    v6618 = 0
end
begin
    v6620 = __foreign_static("Object", "open")
rescue StandardError, SystemStackError
    v6622 = 0
end
begin
    v6624 = __foreign_static("Object\\File", "open")
rescue StandardError, SystemStackError
    v6626 = 0
end
begin
    v6628 = __foreign("open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6630 = 0
end
begin
    v6632 = __foreign_send("rm", "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6634 = 0
end
begin
    v6636 = __foreign_send(nil, "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6638 = 0
end
begin
    v6640 = __foreign_send(1, "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6642 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6644 = __foreign_send(v7, "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6646 = 0
end
begin
    v8 = self
    v6648 = __foreign_send(self, "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6650 = 0
end
begin
    v9 = __const("Kernel")
    v6652 = __foreign_send(v9, "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6654 = 0
end
begin
    v10 = __const("Process")
    v6656 = __foreign_send(v10, "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6658 = 0
end
begin
    v11 = __const("File")
    v6660 = __foreign_send(v11, "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6662 = 0
end
begin
    v12 = __const("IO")
    v6664 = __foreign_send(v12, "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6666 = 0
end
begin
    v13 = Object
    v6668 = __foreign_send(v13, "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6670 = 0
end
begin
    v14 = __const("Object::File")
    v6672 = __foreign_send(v14, "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6674 = 0
end
begin
    v6676 = __foreign_static("Kernel", "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6678 = 0
end
begin
    v6680 = __foreign_static("Process", "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6682 = 0
end
begin
    v6684 = __foreign_static("File", "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6686 = 0
end
begin
    v6688 = __foreign_static("IO", "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6690 = 0
end
begin
    v6692 = __foreign_static("Dir", "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6694 = 0
end
begin
    v6696 = __foreign_static("Object", "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6698 = 0
end
begin
    v6700 = __foreign_static("Object\\File", "open", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6702 = 0
end
begin
    v6704 = __foreign("open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6706 = 0
end
begin
    v6708 = __foreign_send("rm", "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6710 = 0
end
begin
    v6712 = __foreign_send(nil, "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6714 = 0
end
begin
    v6716 = __foreign_send(1, "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6718 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6720 = __foreign_send(v7, "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6722 = 0
end
begin
    v8 = self
    v6724 = __foreign_send(self, "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6726 = 0
end
begin
    v9 = __const("Kernel")
    v6728 = __foreign_send(v9, "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6730 = 0
end
begin
    v10 = __const("Process")
    v6732 = __foreign_send(v10, "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6734 = 0
end
begin
    v11 = __const("File")
    v6736 = __foreign_send(v11, "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6738 = 0
end
begin
    v12 = __const("IO")
    v6740 = __foreign_send(v12, "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6742 = 0
end
begin
    v13 = Object
    v6744 = __foreign_send(v13, "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6746 = 0
end
begin
    v14 = __const("Object::File")
    v6748 = __foreign_send(v14, "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6750 = 0
end
begin
    v6752 = __foreign_static("Kernel", "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6754 = 0
end
begin
    v6756 = __foreign_static("Process", "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6758 = 0
end
begin
    v6760 = __foreign_static("File", "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6762 = 0
end
begin
    v6764 = __foreign_static("IO", "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6766 = 0
end
begin
    v6768 = __foreign_static("Dir", "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6770 = 0
end
begin
    v6772 = __foreign_static("Object", "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6774 = 0
end
begin
    v6776 = __foreign_static("Object\\File", "open", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6778 = 0
end
begin
    v6780 = __foreign("open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6782 = 0
end
begin
    v6784 = __foreign_send("rm", "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6786 = 0
end
begin
    v6788 = __foreign_send(nil, "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6790 = 0
end
begin
    v6792 = __foreign_send(1, "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6794 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6796 = __foreign_send(v7, "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6798 = 0
end
begin
    v8 = self
    v6800 = __foreign_send(self, "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6802 = 0
end
begin
    v9 = __const("Kernel")
    v6804 = __foreign_send(v9, "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6806 = 0
end
begin
    v10 = __const("Process")
    v6808 = __foreign_send(v10, "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6810 = 0
end
begin
    v11 = __const("File")
    v6812 = __foreign_send(v11, "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6814 = 0
end
begin
    v12 = __const("IO")
    v6816 = __foreign_send(v12, "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6818 = 0
end
begin
    v13 = Object
    v6820 = __foreign_send(v13, "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6822 = 0
end
begin
    v14 = __const("Object::File")
    v6824 = __foreign_send(v14, "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6826 = 0
end
begin
    v6828 = __foreign_static("Kernel", "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6830 = 0
end
begin
    v6832 = __foreign_static("Process", "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6834 = 0
end
begin
    v6836 = __foreign_static("File", "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6838 = 0
end
begin
    v6840 = __foreign_static("IO", "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6842 = 0
end
begin
    v6844 = __foreign_static("Dir", "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6846 = 0
end
begin
    v6848 = __foreign_static("Object", "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6850 = 0
end
begin
    v6852 = __foreign_static("Object\\File", "open", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v6854 = 0
end
begin
    v6856 = __foreign("open", "TERM", 1)
rescue StandardError, SystemStackError
    v6858 = 0
end
begin
    v6860 = __foreign_send("rm", "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6862 = 0
end
begin
    v6864 = __foreign_send(nil, "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6866 = 0
end
begin
    v6868 = __foreign_send(1, "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6870 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6872 = __foreign_send(v7, "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6874 = 0
end
begin
    v8 = self
    v6876 = __foreign_send(self, "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6878 = 0
end
begin
    v9 = __const("Kernel")
    v6880 = __foreign_send(v9, "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6882 = 0
end
begin
    v10 = __const("Process")
    v6884 = __foreign_send(v10, "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6886 = 0
end
begin
    v11 = __const("File")
    v6888 = __foreign_send(v11, "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6890 = 0
end
begin
    v12 = __const("IO")
    v6892 = __foreign_send(v12, "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6894 = 0
end
begin
    v13 = Object
    v6896 = __foreign_send(v13, "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6898 = 0
end
begin
    v14 = __const("Object::File")
    v6900 = __foreign_send(v14, "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6902 = 0
end
begin
    v6904 = __foreign_static("Kernel", "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6906 = 0
end
begin
    v6908 = __foreign_static("Process", "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6910 = 0
end
begin
    v6912 = __foreign_static("File", "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6914 = 0
end
begin
    v6916 = __foreign_static("IO", "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6918 = 0
end
begin
    v6920 = __foreign_static("Dir", "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6922 = 0
end
begin
    v6924 = __foreign_static("Object", "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6926 = 0
end
begin
    v6928 = __foreign_static("Object\\File", "open", "TERM", 1)
rescue StandardError, SystemStackError
    v6930 = 0
end
begin
    v6932 = __foreign("popen")
rescue StandardError, SystemStackError
    v6934 = 0
end
begin
    v6936 = __foreign_send("rm", "popen")
rescue StandardError, SystemStackError
    v6938 = 0
end
begin
    v6940 = __foreign_send(nil, "popen")
rescue StandardError, SystemStackError
    v6942 = 0
end
begin
    v6944 = __foreign_send(1, "popen")
rescue StandardError, SystemStackError
    v6946 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v6948 = __foreign_send(v7, "popen")
rescue StandardError, SystemStackError
    v6950 = 0
end
begin
    v8 = self
    v6952 = __foreign_send(self, "popen")
rescue StandardError, SystemStackError
    v6954 = 0
end
begin
    v9 = __const("Kernel")
    v6956 = __foreign_send(v9, "popen")
rescue StandardError, SystemStackError
    v6958 = 0
end
begin
    v10 = __const("Process")
    v6960 = __foreign_send(v10, "popen")
rescue StandardError, SystemStackError
    v6962 = 0
end
begin
    v11 = __const("File")
    v6964 = __foreign_send(v11, "popen")
rescue StandardError, SystemStackError
    v6966 = 0
end
begin
    v12 = __const("IO")
    v6968 = __foreign_send(v12, "popen")
rescue StandardError, SystemStackError
    v6970 = 0
end
begin
    v13 = Object
    v6972 = __foreign_send(v13, "popen")
rescue StandardError, SystemStackError
    v6974 = 0
end
begin
    v14 = __const("Object::File")
    v6976 = __foreign_send(v14, "popen")
rescue StandardError, SystemStackError
    v6978 = 0
end
begin
    v6980 = __foreign_static("Kernel", "popen")
rescue StandardError, SystemStackError
    v6982 = 0
end
begin
    v6984 = __foreign_static("Process", "popen")
rescue StandardError, SystemStackError
    v6986 = 0
end
begin
    v6988 = __foreign_static("File", "popen")
rescue StandardError, SystemStackError
    v6990 = 0
end
begin
    v6992 = __foreign_static("IO", "popen")
rescue StandardError, SystemStackError
    v6994 = 0
end
begin
    v6996 = __foreign_static("Dir", "popen")
rescue StandardError, SystemStackError
    v6998 = 0
end
begin
    v7000 = __foreign_static("Object", "popen")
rescue StandardError, SystemStackError
    v7002 = 0
end
begin
    v7004 = __foreign_static("Object\\File", "popen")
rescue StandardError, SystemStackError
    v7006 = 0
end
begin
    v7008 = __foreign("popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7010 = 0
end
begin
    v7012 = __foreign_send("rm", "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7014 = 0
end
begin
    v7016 = __foreign_send(nil, "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7018 = 0
end
begin
    v7020 = __foreign_send(1, "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7022 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7024 = __foreign_send(v7, "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7026 = 0
end
begin
    v8 = self
    v7028 = __foreign_send(self, "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7030 = 0
end
begin
    v9 = __const("Kernel")
    v7032 = __foreign_send(v9, "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7034 = 0
end
begin
    v10 = __const("Process")
    v7036 = __foreign_send(v10, "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7038 = 0
end
begin
    v11 = __const("File")
    v7040 = __foreign_send(v11, "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7042 = 0
end
begin
    v12 = __const("IO")
    v7044 = __foreign_send(v12, "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7046 = 0
end
begin
    v13 = Object
    v7048 = __foreign_send(v13, "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7050 = 0
end
begin
    v14 = __const("Object::File")
    v7052 = __foreign_send(v14, "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7054 = 0
end
begin
    v7056 = __foreign_static("Kernel", "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7058 = 0
end
begin
    v7060 = __foreign_static("Process", "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7062 = 0
end
begin
    v7064 = __foreign_static("File", "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7066 = 0
end
begin
    v7068 = __foreign_static("IO", "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7070 = 0
end
begin
    v7072 = __foreign_static("Dir", "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7074 = 0
end
begin
    v7076 = __foreign_static("Object", "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7078 = 0
end
begin
    v7080 = __foreign_static("Object\\File", "popen", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7082 = 0
end
begin
    v7084 = __foreign("popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7086 = 0
end
begin
    v7088 = __foreign_send("rm", "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7090 = 0
end
begin
    v7092 = __foreign_send(nil, "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7094 = 0
end
begin
    v7096 = __foreign_send(1, "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7098 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7100 = __foreign_send(v7, "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7102 = 0
end
begin
    v8 = self
    v7104 = __foreign_send(self, "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7106 = 0
end
begin
    v9 = __const("Kernel")
    v7108 = __foreign_send(v9, "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7110 = 0
end
begin
    v10 = __const("Process")
    v7112 = __foreign_send(v10, "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7114 = 0
end
begin
    v11 = __const("File")
    v7116 = __foreign_send(v11, "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7118 = 0
end
begin
    v12 = __const("IO")
    v7120 = __foreign_send(v12, "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7122 = 0
end
begin
    v13 = Object
    v7124 = __foreign_send(v13, "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7126 = 0
end
begin
    v14 = __const("Object::File")
    v7128 = __foreign_send(v14, "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7130 = 0
end
begin
    v7132 = __foreign_static("Kernel", "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7134 = 0
end
begin
    v7136 = __foreign_static("Process", "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7138 = 0
end
begin
    v7140 = __foreign_static("File", "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7142 = 0
end
begin
    v7144 = __foreign_static("IO", "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7146 = 0
end
begin
    v7148 = __foreign_static("Dir", "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7150 = 0
end
begin
    v7152 = __foreign_static("Object", "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7154 = 0
end
begin
    v7156 = __foreign_static("Object\\File", "popen", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7158 = 0
end
begin
    v7160 = __foreign("popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7162 = 0
end
begin
    v7164 = __foreign_send("rm", "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7166 = 0
end
begin
    v7168 = __foreign_send(nil, "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7170 = 0
end
begin
    v7172 = __foreign_send(1, "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7174 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7176 = __foreign_send(v7, "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7178 = 0
end
begin
    v8 = self
    v7180 = __foreign_send(self, "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7182 = 0
end
begin
    v9 = __const("Kernel")
    v7184 = __foreign_send(v9, "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7186 = 0
end
begin
    v10 = __const("Process")
    v7188 = __foreign_send(v10, "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7190 = 0
end
begin
    v11 = __const("File")
    v7192 = __foreign_send(v11, "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7194 = 0
end
begin
    v12 = __const("IO")
    v7196 = __foreign_send(v12, "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7198 = 0
end
begin
    v13 = Object
    v7200 = __foreign_send(v13, "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7202 = 0
end
begin
    v14 = __const("Object::File")
    v7204 = __foreign_send(v14, "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7206 = 0
end
begin
    v7208 = __foreign_static("Kernel", "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7210 = 0
end
begin
    v7212 = __foreign_static("Process", "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7214 = 0
end
begin
    v7216 = __foreign_static("File", "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7218 = 0
end
begin
    v7220 = __foreign_static("IO", "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7222 = 0
end
begin
    v7224 = __foreign_static("Dir", "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7226 = 0
end
begin
    v7228 = __foreign_static("Object", "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7230 = 0
end
begin
    v7232 = __foreign_static("Object\\File", "popen", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7234 = 0
end
begin
    v7236 = __foreign("popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7238 = 0
end
begin
    v7240 = __foreign_send("rm", "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7242 = 0
end
begin
    v7244 = __foreign_send(nil, "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7246 = 0
end
begin
    v7248 = __foreign_send(1, "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7250 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7252 = __foreign_send(v7, "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7254 = 0
end
begin
    v8 = self
    v7256 = __foreign_send(self, "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7258 = 0
end
begin
    v9 = __const("Kernel")
    v7260 = __foreign_send(v9, "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7262 = 0
end
begin
    v10 = __const("Process")
    v7264 = __foreign_send(v10, "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7266 = 0
end
begin
    v11 = __const("File")
    v7268 = __foreign_send(v11, "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7270 = 0
end
begin
    v12 = __const("IO")
    v7272 = __foreign_send(v12, "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7274 = 0
end
begin
    v13 = Object
    v7276 = __foreign_send(v13, "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7278 = 0
end
begin
    v14 = __const("Object::File")
    v7280 = __foreign_send(v14, "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7282 = 0
end
begin
    v7284 = __foreign_static("Kernel", "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7286 = 0
end
begin
    v7288 = __foreign_static("Process", "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7290 = 0
end
begin
    v7292 = __foreign_static("File", "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7294 = 0
end
begin
    v7296 = __foreign_static("IO", "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7298 = 0
end
begin
    v7300 = __foreign_static("Dir", "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7302 = 0
end
begin
    v7304 = __foreign_static("Object", "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7306 = 0
end
begin
    v7308 = __foreign_static("Object\\File", "popen", "TERM", 1)
rescue StandardError, SystemStackError
    v7310 = 0
end
begin
    v7312 = __foreign("public_send")
rescue StandardError, SystemStackError
    v7314 = 0
end
begin
    v7316 = __foreign_send("rm", "public_send")
rescue StandardError, SystemStackError
    v7318 = 0
end
begin
    v7320 = __foreign_send(nil, "public_send")
rescue StandardError, SystemStackError
    v7322 = 0
end
begin
    v7324 = __foreign_send(1, "public_send")
rescue StandardError, SystemStackError
    v7326 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7328 = __foreign_send(v7, "public_send")
rescue StandardError, SystemStackError
    v7330 = 0
end
begin
    v8 = self
    v7332 = __foreign_send(self, "public_send")
rescue StandardError, SystemStackError
    v7334 = 0
end
begin
    v9 = __const("Kernel")
    v7336 = __foreign_send(v9, "public_send")
rescue StandardError, SystemStackError
    v7338 = 0
end
begin
    v10 = __const("Process")
    v7340 = __foreign_send(v10, "public_send")
rescue StandardError, SystemStackError
    v7342 = 0
end
begin
    v11 = __const("File")
    v7344 = __foreign_send(v11, "public_send")
rescue StandardError, SystemStackError
    v7346 = 0
end
begin
    v12 = __const("IO")
    v7348 = __foreign_send(v12, "public_send")
rescue StandardError, SystemStackError
    v7350 = 0
end
begin
    v13 = Object
    v7352 = __foreign_send(v13, "public_send")
rescue StandardError, SystemStackError
    v7354 = 0
end
begin
    v14 = __const("Object::File")
    v7356 = __foreign_send(v14, "public_send")
rescue StandardError, SystemStackError
    v7358 = 0
end
begin
    v7360 = __foreign_static("Kernel", "public_send")
rescue StandardError, SystemStackError
    v7362 = 0
end
begin
    v7364 = __foreign_static("Process", "public_send")
rescue StandardError, SystemStackError
    v7366 = 0
end
begin
    v7368 = __foreign_static("File", "public_send")
rescue StandardError, SystemStackError
    v7370 = 0
end
begin
    v7372 = __foreign_static("IO", "public_send")
rescue StandardError, SystemStackError
    v7374 = 0
end
begin
    v7376 = __foreign_static("Dir", "public_send")
rescue StandardError, SystemStackError
    v7378 = 0
end
begin
    v7380 = __foreign_static("Object", "public_send")
rescue StandardError, SystemStackError
    v7382 = 0
end
begin
    v7384 = __foreign_static("Object\\File", "public_send")
rescue StandardError, SystemStackError
    v7386 = 0
end
begin
    v7388 = __foreign("public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7390 = 0
end
begin
    v7392 = __foreign_send("rm", "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7394 = 0
end
begin
    v7396 = __foreign_send(nil, "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7398 = 0
end
begin
    v7400 = __foreign_send(1, "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7402 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7404 = __foreign_send(v7, "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7406 = 0
end
begin
    v8 = self
    v7408 = __foreign_send(self, "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7410 = 0
end
begin
    v9 = __const("Kernel")
    v7412 = __foreign_send(v9, "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7414 = 0
end
begin
    v10 = __const("Process")
    v7416 = __foreign_send(v10, "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7418 = 0
end
begin
    v11 = __const("File")
    v7420 = __foreign_send(v11, "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7422 = 0
end
begin
    v12 = __const("IO")
    v7424 = __foreign_send(v12, "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7426 = 0
end
begin
    v13 = Object
    v7428 = __foreign_send(v13, "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7430 = 0
end
begin
    v14 = __const("Object::File")
    v7432 = __foreign_send(v14, "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7434 = 0
end
begin
    v7436 = __foreign_static("Kernel", "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7438 = 0
end
begin
    v7440 = __foreign_static("Process", "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7442 = 0
end
begin
    v7444 = __foreign_static("File", "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7446 = 0
end
begin
    v7448 = __foreign_static("IO", "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7450 = 0
end
begin
    v7452 = __foreign_static("Dir", "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7454 = 0
end
begin
    v7456 = __foreign_static("Object", "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7458 = 0
end
begin
    v7460 = __foreign_static("Object\\File", "public_send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7462 = 0
end
begin
    v7464 = __foreign("public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7466 = 0
end
begin
    v7468 = __foreign_send("rm", "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7470 = 0
end
begin
    v7472 = __foreign_send(nil, "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7474 = 0
end
begin
    v7476 = __foreign_send(1, "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7478 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7480 = __foreign_send(v7, "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7482 = 0
end
begin
    v8 = self
    v7484 = __foreign_send(self, "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7486 = 0
end
begin
    v9 = __const("Kernel")
    v7488 = __foreign_send(v9, "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7490 = 0
end
begin
    v10 = __const("Process")
    v7492 = __foreign_send(v10, "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7494 = 0
end
begin
    v11 = __const("File")
    v7496 = __foreign_send(v11, "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7498 = 0
end
begin
    v12 = __const("IO")
    v7500 = __foreign_send(v12, "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7502 = 0
end
begin
    v13 = Object
    v7504 = __foreign_send(v13, "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7506 = 0
end
begin
    v14 = __const("Object::File")
    v7508 = __foreign_send(v14, "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7510 = 0
end
begin
    v7512 = __foreign_static("Kernel", "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7514 = 0
end
begin
    v7516 = __foreign_static("Process", "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7518 = 0
end
begin
    v7520 = __foreign_static("File", "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7522 = 0
end
begin
    v7524 = __foreign_static("IO", "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7526 = 0
end
begin
    v7528 = __foreign_static("Dir", "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7530 = 0
end
begin
    v7532 = __foreign_static("Object", "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7534 = 0
end
begin
    v7536 = __foreign_static("Object\\File", "public_send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7538 = 0
end
begin
    v7540 = __foreign("public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7542 = 0
end
begin
    v7544 = __foreign_send("rm", "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7546 = 0
end
begin
    v7548 = __foreign_send(nil, "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7550 = 0
end
begin
    v7552 = __foreign_send(1, "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7554 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7556 = __foreign_send(v7, "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7558 = 0
end
begin
    v8 = self
    v7560 = __foreign_send(self, "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7562 = 0
end
begin
    v9 = __const("Kernel")
    v7564 = __foreign_send(v9, "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7566 = 0
end
begin
    v10 = __const("Process")
    v7568 = __foreign_send(v10, "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7570 = 0
end
begin
    v11 = __const("File")
    v7572 = __foreign_send(v11, "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7574 = 0
end
begin
    v12 = __const("IO")
    v7576 = __foreign_send(v12, "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7578 = 0
end
begin
    v13 = Object
    v7580 = __foreign_send(v13, "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7582 = 0
end
begin
    v14 = __const("Object::File")
    v7584 = __foreign_send(v14, "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7586 = 0
end
begin
    v7588 = __foreign_static("Kernel", "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7590 = 0
end
begin
    v7592 = __foreign_static("Process", "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7594 = 0
end
begin
    v7596 = __foreign_static("File", "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7598 = 0
end
begin
    v7600 = __foreign_static("IO", "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7602 = 0
end
begin
    v7604 = __foreign_static("Dir", "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7606 = 0
end
begin
    v7608 = __foreign_static("Object", "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7610 = 0
end
begin
    v7612 = __foreign_static("Object\\File", "public_send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7614 = 0
end
begin
    v7616 = __foreign("public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7618 = 0
end
begin
    v7620 = __foreign_send("rm", "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7622 = 0
end
begin
    v7624 = __foreign_send(nil, "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7626 = 0
end
begin
    v7628 = __foreign_send(1, "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7630 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7632 = __foreign_send(v7, "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7634 = 0
end
begin
    v8 = self
    v7636 = __foreign_send(self, "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7638 = 0
end
begin
    v9 = __const("Kernel")
    v7640 = __foreign_send(v9, "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7642 = 0
end
begin
    v10 = __const("Process")
    v7644 = __foreign_send(v10, "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7646 = 0
end
begin
    v11 = __const("File")
    v7648 = __foreign_send(v11, "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7650 = 0
end
begin
    v12 = __const("IO")
    v7652 = __foreign_send(v12, "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7654 = 0
end
begin
    v13 = Object
    v7656 = __foreign_send(v13, "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7658 = 0
end
begin
    v14 = __const("Object::File")
    v7660 = __foreign_send(v14, "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7662 = 0
end
begin
    v7664 = __foreign_static("Kernel", "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7666 = 0
end
begin
    v7668 = __foreign_static("Process", "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7670 = 0
end
begin
    v7672 = __foreign_static("File", "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7674 = 0
end
begin
    v7676 = __foreign_static("IO", "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7678 = 0
end
begin
    v7680 = __foreign_static("Dir", "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7682 = 0
end
begin
    v7684 = __foreign_static("Object", "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7686 = 0
end
begin
    v7688 = __foreign_static("Object\\File", "public_send", "TERM", 1)
rescue StandardError, SystemStackError
    v7690 = 0
end
begin
    v7692 = __foreign("raise")
rescue StandardError, SystemStackError
    v7694 = 0
end
begin
    v7696 = __foreign_send("rm", "raise")
rescue StandardError, SystemStackError
    v7698 = 0
end
begin
    v7700 = __foreign_send(nil, "raise")
rescue StandardError, SystemStackError
    v7702 = 0
end
begin
    v7704 = __foreign_send(1, "raise")
rescue StandardError, SystemStackError
    v7706 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7708 = __foreign_send(v7, "raise")
rescue StandardError, SystemStackError
    v7710 = 0
end
begin
    v8 = self
    v7712 = __foreign_send(self, "raise")
rescue StandardError, SystemStackError
    v7714 = 0
end
begin
    v9 = __const("Kernel")
    v7716 = __foreign_send(v9, "raise")
rescue StandardError, SystemStackError
    v7718 = 0
end
begin
    v10 = __const("Process")
    v7720 = __foreign_send(v10, "raise")
rescue StandardError, SystemStackError
    v7722 = 0
end
begin
    v11 = __const("File")
    v7724 = __foreign_send(v11, "raise")
rescue StandardError, SystemStackError
    v7726 = 0
end
begin
    v12 = __const("IO")
    v7728 = __foreign_send(v12, "raise")
rescue StandardError, SystemStackError
    v7730 = 0
end
begin
    v13 = Object
    v7732 = __foreign_send(v13, "raise")
rescue StandardError, SystemStackError
    v7734 = 0
end
begin
    v14 = __const("Object::File")
    v7736 = __foreign_send(v14, "raise")
rescue StandardError, SystemStackError
    v7738 = 0
end
begin
    v7740 = __foreign_static("Kernel", "raise")
rescue StandardError, SystemStackError
    v7742 = 0
end
begin
    v7744 = __foreign_static("Process", "raise")
rescue StandardError, SystemStackError
    v7746 = 0
end
begin
    v7748 = __foreign_static("File", "raise")
rescue StandardError, SystemStackError
    v7750 = 0
end
begin
    v7752 = __foreign_static("IO", "raise")
rescue StandardError, SystemStackError
    v7754 = 0
end
begin
    v7756 = __foreign_static("Dir", "raise")
rescue StandardError, SystemStackError
    v7758 = 0
end
begin
    v7760 = __foreign_static("Object", "raise")
rescue StandardError, SystemStackError
    v7762 = 0
end
begin
    v7764 = __foreign_static("Object\\File", "raise")
rescue StandardError, SystemStackError
    v7766 = 0
end
begin
    v7768 = __foreign("raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7770 = 0
end
begin
    v7772 = __foreign_send("rm", "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7774 = 0
end
begin
    v7776 = __foreign_send(nil, "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7778 = 0
end
begin
    v7780 = __foreign_send(1, "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7782 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7784 = __foreign_send(v7, "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7786 = 0
end
begin
    v8 = self
    v7788 = __foreign_send(self, "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7790 = 0
end
begin
    v9 = __const("Kernel")
    v7792 = __foreign_send(v9, "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7794 = 0
end
begin
    v10 = __const("Process")
    v7796 = __foreign_send(v10, "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7798 = 0
end
begin
    v11 = __const("File")
    v7800 = __foreign_send(v11, "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7802 = 0
end
begin
    v12 = __const("IO")
    v7804 = __foreign_send(v12, "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7806 = 0
end
begin
    v13 = Object
    v7808 = __foreign_send(v13, "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7810 = 0
end
begin
    v14 = __const("Object::File")
    v7812 = __foreign_send(v14, "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7814 = 0
end
begin
    v7816 = __foreign_static("Kernel", "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7818 = 0
end
begin
    v7820 = __foreign_static("Process", "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7822 = 0
end
begin
    v7824 = __foreign_static("File", "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7826 = 0
end
begin
    v7828 = __foreign_static("IO", "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7830 = 0
end
begin
    v7832 = __foreign_static("Dir", "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7834 = 0
end
begin
    v7836 = __foreign_static("Object", "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7838 = 0
end
begin
    v7840 = __foreign_static("Object\\File", "raise", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7842 = 0
end
begin
    v7844 = __foreign("raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7846 = 0
end
begin
    v7848 = __foreign_send("rm", "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7850 = 0
end
begin
    v7852 = __foreign_send(nil, "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7854 = 0
end
begin
    v7856 = __foreign_send(1, "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7858 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7860 = __foreign_send(v7, "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7862 = 0
end
begin
    v8 = self
    v7864 = __foreign_send(self, "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7866 = 0
end
begin
    v9 = __const("Kernel")
    v7868 = __foreign_send(v9, "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7870 = 0
end
begin
    v10 = __const("Process")
    v7872 = __foreign_send(v10, "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7874 = 0
end
begin
    v11 = __const("File")
    v7876 = __foreign_send(v11, "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7878 = 0
end
begin
    v12 = __const("IO")
    v7880 = __foreign_send(v12, "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7882 = 0
end
begin
    v13 = Object
    v7884 = __foreign_send(v13, "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7886 = 0
end
begin
    v14 = __const("Object::File")
    v7888 = __foreign_send(v14, "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7890 = 0
end
begin
    v7892 = __foreign_static("Kernel", "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7894 = 0
end
begin
    v7896 = __foreign_static("Process", "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7898 = 0
end
begin
    v7900 = __foreign_static("File", "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7902 = 0
end
begin
    v7904 = __foreign_static("IO", "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7906 = 0
end
begin
    v7908 = __foreign_static("Dir", "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7910 = 0
end
begin
    v7912 = __foreign_static("Object", "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7914 = 0
end
begin
    v7916 = __foreign_static("Object\\File", "raise", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7918 = 0
end
begin
    v7920 = __foreign("raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7922 = 0
end
begin
    v7924 = __foreign_send("rm", "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7926 = 0
end
begin
    v7928 = __foreign_send(nil, "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7930 = 0
end
begin
    v7932 = __foreign_send(1, "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7934 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v7936 = __foreign_send(v7, "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7938 = 0
end
begin
    v8 = self
    v7940 = __foreign_send(self, "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7942 = 0
end
begin
    v9 = __const("Kernel")
    v7944 = __foreign_send(v9, "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7946 = 0
end
begin
    v10 = __const("Process")
    v7948 = __foreign_send(v10, "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7950 = 0
end
begin
    v11 = __const("File")
    v7952 = __foreign_send(v11, "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7954 = 0
end
begin
    v12 = __const("IO")
    v7956 = __foreign_send(v12, "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7958 = 0
end
begin
    v13 = Object
    v7960 = __foreign_send(v13, "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7962 = 0
end
begin
    v14 = __const("Object::File")
    v7964 = __foreign_send(v14, "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7966 = 0
end
begin
    v7968 = __foreign_static("Kernel", "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7970 = 0
end
begin
    v7972 = __foreign_static("Process", "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7974 = 0
end
begin
    v7976 = __foreign_static("File", "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7978 = 0
end
begin
    v7980 = __foreign_static("IO", "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7982 = 0
end
begin
    v7984 = __foreign_static("Dir", "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7986 = 0
end
begin
    v7988 = __foreign_static("Object", "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7990 = 0
end
begin
    v7992 = __foreign_static("Object\\File", "raise", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v7994 = 0
end
begin
    v7996 = __foreign("raise", "TERM", 1)
rescue StandardError, SystemStackError
    v7998 = 0
end
begin
    v8000 = __foreign_send("rm", "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8002 = 0
end
begin
    v8004 = __foreign_send(nil, "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8006 = 0
end
begin
    v8008 = __foreign_send(1, "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8010 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8012 = __foreign_send(v7, "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8014 = 0
end
begin
    v8 = self
    v8016 = __foreign_send(self, "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8018 = 0
end
begin
    v9 = __const("Kernel")
    v8020 = __foreign_send(v9, "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8022 = 0
end
begin
    v10 = __const("Process")
    v8024 = __foreign_send(v10, "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8026 = 0
end
begin
    v11 = __const("File")
    v8028 = __foreign_send(v11, "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8030 = 0
end
begin
    v12 = __const("IO")
    v8032 = __foreign_send(v12, "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8034 = 0
end
begin
    v13 = Object
    v8036 = __foreign_send(v13, "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8038 = 0
end
begin
    v14 = __const("Object::File")
    v8040 = __foreign_send(v14, "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8042 = 0
end
begin
    v8044 = __foreign_static("Kernel", "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8046 = 0
end
begin
    v8048 = __foreign_static("Process", "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8050 = 0
end
begin
    v8052 = __foreign_static("File", "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8054 = 0
end
begin
    v8056 = __foreign_static("IO", "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8058 = 0
end
begin
    v8060 = __foreign_static("Dir", "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8062 = 0
end
begin
    v8064 = __foreign_static("Object", "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8066 = 0
end
begin
    v8068 = __foreign_static("Object\\File", "raise", "TERM", 1)
rescue StandardError, SystemStackError
    v8070 = 0
end
begin
    v8072 = __foreign("readline")
rescue StandardError, SystemStackError
    v8074 = 0
end
begin
    v8076 = __foreign_send("rm", "readline")
rescue StandardError, SystemStackError
    v8078 = 0
end
begin
    v8080 = __foreign_send(nil, "readline")
rescue StandardError, SystemStackError
    v8082 = 0
end
begin
    v8084 = __foreign_send(1, "readline")
rescue StandardError, SystemStackError
    v8086 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8088 = __foreign_send(v7, "readline")
rescue StandardError, SystemStackError
    v8090 = 0
end
begin
    v8 = self
    v8092 = __foreign_send(self, "readline")
rescue StandardError, SystemStackError
    v8094 = 0
end
begin
    v9 = __const("Kernel")
    v8096 = __foreign_send(v9, "readline")
rescue StandardError, SystemStackError
    v8098 = 0
end
begin
    v10 = __const("Process")
    v8100 = __foreign_send(v10, "readline")
rescue StandardError, SystemStackError
    v8102 = 0
end
begin
    v11 = __const("File")
    v8104 = __foreign_send(v11, "readline")
rescue StandardError, SystemStackError
    v8106 = 0
end
begin
    v12 = __const("IO")
    v8108 = __foreign_send(v12, "readline")
rescue StandardError, SystemStackError
    v8110 = 0
end
begin
    v13 = Object
    v8112 = __foreign_send(v13, "readline")
rescue StandardError, SystemStackError
    v8114 = 0
end
begin
    v14 = __const("Object::File")
    v8116 = __foreign_send(v14, "readline")
rescue StandardError, SystemStackError
    v8118 = 0
end
begin
    v8120 = __foreign_static("Kernel", "readline")
rescue StandardError, SystemStackError
    v8122 = 0
end
begin
    v8124 = __foreign_static("Process", "readline")
rescue StandardError, SystemStackError
    v8126 = 0
end
begin
    v8128 = __foreign_static("File", "readline")
rescue StandardError, SystemStackError
    v8130 = 0
end
begin
    v8132 = __foreign_static("IO", "readline")
rescue StandardError, SystemStackError
    v8134 = 0
end
begin
    v8136 = __foreign_static("Dir", "readline")
rescue StandardError, SystemStackError
    v8138 = 0
end
begin
    v8140 = __foreign_static("Object", "readline")
rescue StandardError, SystemStackError
    v8142 = 0
end
begin
    v8144 = __foreign_static("Object\\File", "readline")
rescue StandardError, SystemStackError
    v8146 = 0
end
begin
    v8148 = __foreign("readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8150 = 0
end
begin
    v8152 = __foreign_send("rm", "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8154 = 0
end
begin
    v8156 = __foreign_send(nil, "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8158 = 0
end
begin
    v8160 = __foreign_send(1, "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8162 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8164 = __foreign_send(v7, "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8166 = 0
end
begin
    v8 = self
    v8168 = __foreign_send(self, "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8170 = 0
end
begin
    v9 = __const("Kernel")
    v8172 = __foreign_send(v9, "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8174 = 0
end
begin
    v10 = __const("Process")
    v8176 = __foreign_send(v10, "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8178 = 0
end
begin
    v11 = __const("File")
    v8180 = __foreign_send(v11, "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8182 = 0
end
begin
    v12 = __const("IO")
    v8184 = __foreign_send(v12, "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8186 = 0
end
begin
    v13 = Object
    v8188 = __foreign_send(v13, "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8190 = 0
end
begin
    v14 = __const("Object::File")
    v8192 = __foreign_send(v14, "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8194 = 0
end
begin
    v8196 = __foreign_static("Kernel", "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8198 = 0
end
begin
    v8200 = __foreign_static("Process", "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8202 = 0
end
begin
    v8204 = __foreign_static("File", "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8206 = 0
end
begin
    v8208 = __foreign_static("IO", "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8210 = 0
end
begin
    v8212 = __foreign_static("Dir", "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8214 = 0
end
begin
    v8216 = __foreign_static("Object", "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8218 = 0
end
begin
    v8220 = __foreign_static("Object\\File", "readline", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8222 = 0
end
begin
    v8224 = __foreign("readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8226 = 0
end
begin
    v8228 = __foreign_send("rm", "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8230 = 0
end
begin
    v8232 = __foreign_send(nil, "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8234 = 0
end
begin
    v8236 = __foreign_send(1, "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8238 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8240 = __foreign_send(v7, "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8242 = 0
end
begin
    v8 = self
    v8244 = __foreign_send(self, "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8246 = 0
end
begin
    v9 = __const("Kernel")
    v8248 = __foreign_send(v9, "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8250 = 0
end
begin
    v10 = __const("Process")
    v8252 = __foreign_send(v10, "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8254 = 0
end
begin
    v11 = __const("File")
    v8256 = __foreign_send(v11, "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8258 = 0
end
begin
    v12 = __const("IO")
    v8260 = __foreign_send(v12, "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8262 = 0
end
begin
    v13 = Object
    v8264 = __foreign_send(v13, "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8266 = 0
end
begin
    v14 = __const("Object::File")
    v8268 = __foreign_send(v14, "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8270 = 0
end
begin
    v8272 = __foreign_static("Kernel", "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8274 = 0
end
begin
    v8276 = __foreign_static("Process", "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8278 = 0
end
begin
    v8280 = __foreign_static("File", "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8282 = 0
end
begin
    v8284 = __foreign_static("IO", "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8286 = 0
end
begin
    v8288 = __foreign_static("Dir", "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8290 = 0
end
begin
    v8292 = __foreign_static("Object", "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8294 = 0
end
begin
    v8296 = __foreign_static("Object\\File", "readline", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8298 = 0
end
begin
    v8300 = __foreign("readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8302 = 0
end
begin
    v8304 = __foreign_send("rm", "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8306 = 0
end
begin
    v8308 = __foreign_send(nil, "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8310 = 0
end
begin
    v8312 = __foreign_send(1, "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8314 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8316 = __foreign_send(v7, "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8318 = 0
end
begin
    v8 = self
    v8320 = __foreign_send(self, "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8322 = 0
end
begin
    v9 = __const("Kernel")
    v8324 = __foreign_send(v9, "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8326 = 0
end
begin
    v10 = __const("Process")
    v8328 = __foreign_send(v10, "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8330 = 0
end
begin
    v11 = __const("File")
    v8332 = __foreign_send(v11, "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8334 = 0
end
begin
    v12 = __const("IO")
    v8336 = __foreign_send(v12, "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8338 = 0
end
begin
    v13 = Object
    v8340 = __foreign_send(v13, "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8342 = 0
end
begin
    v14 = __const("Object::File")
    v8344 = __foreign_send(v14, "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8346 = 0
end
begin
    v8348 = __foreign_static("Kernel", "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8350 = 0
end
begin
    v8352 = __foreign_static("Process", "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8354 = 0
end
begin
    v8356 = __foreign_static("File", "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8358 = 0
end
begin
    v8360 = __foreign_static("IO", "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8362 = 0
end
begin
    v8364 = __foreign_static("Dir", "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8366 = 0
end
begin
    v8368 = __foreign_static("Object", "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8370 = 0
end
begin
    v8372 = __foreign_static("Object\\File", "readline", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8374 = 0
end
begin
    v8376 = __foreign("readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8378 = 0
end
begin
    v8380 = __foreign_send("rm", "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8382 = 0
end
begin
    v8384 = __foreign_send(nil, "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8386 = 0
end
begin
    v8388 = __foreign_send(1, "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8390 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8392 = __foreign_send(v7, "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8394 = 0
end
begin
    v8 = self
    v8396 = __foreign_send(self, "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8398 = 0
end
begin
    v9 = __const("Kernel")
    v8400 = __foreign_send(v9, "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8402 = 0
end
begin
    v10 = __const("Process")
    v8404 = __foreign_send(v10, "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8406 = 0
end
begin
    v11 = __const("File")
    v8408 = __foreign_send(v11, "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8410 = 0
end
begin
    v12 = __const("IO")
    v8412 = __foreign_send(v12, "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8414 = 0
end
begin
    v13 = Object
    v8416 = __foreign_send(v13, "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8418 = 0
end
begin
    v14 = __const("Object::File")
    v8420 = __foreign_send(v14, "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8422 = 0
end
begin
    v8424 = __foreign_static("Kernel", "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8426 = 0
end
begin
    v8428 = __foreign_static("Process", "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8430 = 0
end
begin
    v8432 = __foreign_static("File", "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8434 = 0
end
begin
    v8436 = __foreign_static("IO", "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8438 = 0
end
begin
    v8440 = __foreign_static("Dir", "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8442 = 0
end
begin
    v8444 = __foreign_static("Object", "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8446 = 0
end
begin
    v8448 = __foreign_static("Object\\File", "readline", "TERM", 1)
rescue StandardError, SystemStackError
    v8450 = 0
end
begin
    v8452 = __foreign("readlines")
rescue StandardError, SystemStackError
    v8454 = 0
end
begin
    v8456 = __foreign_send("rm", "readlines")
rescue StandardError, SystemStackError
    v8458 = 0
end
begin
    v8460 = __foreign_send(nil, "readlines")
rescue StandardError, SystemStackError
    v8462 = 0
end
begin
    v8464 = __foreign_send(1, "readlines")
rescue StandardError, SystemStackError
    v8466 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8468 = __foreign_send(v7, "readlines")
rescue StandardError, SystemStackError
    v8470 = 0
end
begin
    v8 = self
    v8472 = __foreign_send(self, "readlines")
rescue StandardError, SystemStackError
    v8474 = 0
end
begin
    v9 = __const("Kernel")
    v8476 = __foreign_send(v9, "readlines")
rescue StandardError, SystemStackError
    v8478 = 0
end
begin
    v10 = __const("Process")
    v8480 = __foreign_send(v10, "readlines")
rescue StandardError, SystemStackError
    v8482 = 0
end
begin
    v11 = __const("File")
    v8484 = __foreign_send(v11, "readlines")
rescue StandardError, SystemStackError
    v8486 = 0
end
begin
    v12 = __const("IO")
    v8488 = __foreign_send(v12, "readlines")
rescue StandardError, SystemStackError
    v8490 = 0
end
begin
    v13 = Object
    v8492 = __foreign_send(v13, "readlines")
rescue StandardError, SystemStackError
    v8494 = 0
end
begin
    v14 = __const("Object::File")
    v8496 = __foreign_send(v14, "readlines")
rescue StandardError, SystemStackError
    v8498 = 0
end
begin
    v8500 = __foreign_static("Kernel", "readlines")
rescue StandardError, SystemStackError
    v8502 = 0
end
begin
    v8504 = __foreign_static("Process", "readlines")
rescue StandardError, SystemStackError
    v8506 = 0
end
begin
    v8508 = __foreign_static("File", "readlines")
rescue StandardError, SystemStackError
    v8510 = 0
end
begin
    v8512 = __foreign_static("IO", "readlines")
rescue StandardError, SystemStackError
    v8514 = 0
end
begin
    v8516 = __foreign_static("Dir", "readlines")
rescue StandardError, SystemStackError
    v8518 = 0
end
begin
    v8520 = __foreign_static("Object", "readlines")
rescue StandardError, SystemStackError
    v8522 = 0
end
begin
    v8524 = __foreign_static("Object\\File", "readlines")
rescue StandardError, SystemStackError
    v8526 = 0
end
begin
    v8528 = __foreign("readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8530 = 0
end
begin
    v8532 = __foreign_send("rm", "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8534 = 0
end
begin
    v8536 = __foreign_send(nil, "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8538 = 0
end
begin
    v8540 = __foreign_send(1, "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8542 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8544 = __foreign_send(v7, "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8546 = 0
end
begin
    v8 = self
    v8548 = __foreign_send(self, "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8550 = 0
end
begin
    v9 = __const("Kernel")
    v8552 = __foreign_send(v9, "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8554 = 0
end
begin
    v10 = __const("Process")
    v8556 = __foreign_send(v10, "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8558 = 0
end
begin
    v11 = __const("File")
    v8560 = __foreign_send(v11, "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8562 = 0
end
begin
    v12 = __const("IO")
    v8564 = __foreign_send(v12, "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8566 = 0
end
begin
    v13 = Object
    v8568 = __foreign_send(v13, "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8570 = 0
end
begin
    v14 = __const("Object::File")
    v8572 = __foreign_send(v14, "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8574 = 0
end
begin
    v8576 = __foreign_static("Kernel", "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8578 = 0
end
begin
    v8580 = __foreign_static("Process", "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8582 = 0
end
begin
    v8584 = __foreign_static("File", "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8586 = 0
end
begin
    v8588 = __foreign_static("IO", "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8590 = 0
end
begin
    v8592 = __foreign_static("Dir", "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8594 = 0
end
begin
    v8596 = __foreign_static("Object", "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8598 = 0
end
begin
    v8600 = __foreign_static("Object\\File", "readlines", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8602 = 0
end
begin
    v8604 = __foreign("readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8606 = 0
end
begin
    v8608 = __foreign_send("rm", "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8610 = 0
end
begin
    v8612 = __foreign_send(nil, "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8614 = 0
end
begin
    v8616 = __foreign_send(1, "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8618 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8620 = __foreign_send(v7, "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8622 = 0
end
begin
    v8 = self
    v8624 = __foreign_send(self, "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8626 = 0
end
begin
    v9 = __const("Kernel")
    v8628 = __foreign_send(v9, "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8630 = 0
end
begin
    v10 = __const("Process")
    v8632 = __foreign_send(v10, "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8634 = 0
end
begin
    v11 = __const("File")
    v8636 = __foreign_send(v11, "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8638 = 0
end
begin
    v12 = __const("IO")
    v8640 = __foreign_send(v12, "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8642 = 0
end
begin
    v13 = Object
    v8644 = __foreign_send(v13, "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8646 = 0
end
begin
    v14 = __const("Object::File")
    v8648 = __foreign_send(v14, "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8650 = 0
end
begin
    v8652 = __foreign_static("Kernel", "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8654 = 0
end
begin
    v8656 = __foreign_static("Process", "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8658 = 0
end
begin
    v8660 = __foreign_static("File", "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8662 = 0
end
begin
    v8664 = __foreign_static("IO", "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8666 = 0
end
begin
    v8668 = __foreign_static("Dir", "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8670 = 0
end
begin
    v8672 = __foreign_static("Object", "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8674 = 0
end
begin
    v8676 = __foreign_static("Object\\File", "readlines", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8678 = 0
end
begin
    v8680 = __foreign("readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8682 = 0
end
begin
    v8684 = __foreign_send("rm", "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8686 = 0
end
begin
    v8688 = __foreign_send(nil, "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8690 = 0
end
begin
    v8692 = __foreign_send(1, "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8694 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8696 = __foreign_send(v7, "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8698 = 0
end
begin
    v8 = self
    v8700 = __foreign_send(self, "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8702 = 0
end
begin
    v9 = __const("Kernel")
    v8704 = __foreign_send(v9, "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8706 = 0
end
begin
    v10 = __const("Process")
    v8708 = __foreign_send(v10, "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8710 = 0
end
begin
    v11 = __const("File")
    v8712 = __foreign_send(v11, "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8714 = 0
end
begin
    v12 = __const("IO")
    v8716 = __foreign_send(v12, "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8718 = 0
end
begin
    v13 = Object
    v8720 = __foreign_send(v13, "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8722 = 0
end
begin
    v14 = __const("Object::File")
    v8724 = __foreign_send(v14, "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8726 = 0
end
begin
    v8728 = __foreign_static("Kernel", "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8730 = 0
end
begin
    v8732 = __foreign_static("Process", "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8734 = 0
end
begin
    v8736 = __foreign_static("File", "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8738 = 0
end
begin
    v8740 = __foreign_static("IO", "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8742 = 0
end
begin
    v8744 = __foreign_static("Dir", "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8746 = 0
end
begin
    v8748 = __foreign_static("Object", "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8750 = 0
end
begin
    v8752 = __foreign_static("Object\\File", "readlines", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8754 = 0
end
begin
    v8756 = __foreign("readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8758 = 0
end
begin
    v8760 = __foreign_send("rm", "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8762 = 0
end
begin
    v8764 = __foreign_send(nil, "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8766 = 0
end
begin
    v8768 = __foreign_send(1, "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8770 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8772 = __foreign_send(v7, "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8774 = 0
end
begin
    v8 = self
    v8776 = __foreign_send(self, "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8778 = 0
end
begin
    v9 = __const("Kernel")
    v8780 = __foreign_send(v9, "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8782 = 0
end
begin
    v10 = __const("Process")
    v8784 = __foreign_send(v10, "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8786 = 0
end
begin
    v11 = __const("File")
    v8788 = __foreign_send(v11, "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8790 = 0
end
begin
    v12 = __const("IO")
    v8792 = __foreign_send(v12, "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8794 = 0
end
begin
    v13 = Object
    v8796 = __foreign_send(v13, "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8798 = 0
end
begin
    v14 = __const("Object::File")
    v8800 = __foreign_send(v14, "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8802 = 0
end
begin
    v8804 = __foreign_static("Kernel", "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8806 = 0
end
begin
    v8808 = __foreign_static("Process", "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8810 = 0
end
begin
    v8812 = __foreign_static("File", "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8814 = 0
end
begin
    v8816 = __foreign_static("IO", "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8818 = 0
end
begin
    v8820 = __foreign_static("Dir", "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8822 = 0
end
begin
    v8824 = __foreign_static("Object", "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8826 = 0
end
begin
    v8828 = __foreign_static("Object\\File", "readlines", "TERM", 1)
rescue StandardError, SystemStackError
    v8830 = 0
end
begin
    v8832 = __foreign("select")
rescue StandardError, SystemStackError
    v8834 = 0
end
begin
    v8836 = __foreign_send("rm", "select")
rescue StandardError, SystemStackError
    v8838 = 0
end
begin
    v8840 = __foreign_send(nil, "select")
rescue StandardError, SystemStackError
    v8842 = 0
end
begin
    v8844 = __foreign_send(1, "select")
rescue StandardError, SystemStackError
    v8846 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8848 = __foreign_send(v7, "select")
rescue StandardError, SystemStackError
    v8850 = 0
end
begin
    v8 = self
    v8852 = __foreign_send(self, "select")
rescue StandardError, SystemStackError
    v8854 = 0
end
begin
    v9 = __const("Kernel")
    v8856 = __foreign_send(v9, "select")
rescue StandardError, SystemStackError
    v8858 = 0
end
begin
    v10 = __const("Process")
    v8860 = __foreign_send(v10, "select")
rescue StandardError, SystemStackError
    v8862 = 0
end
begin
    v11 = __const("File")
    v8864 = __foreign_send(v11, "select")
rescue StandardError, SystemStackError
    v8866 = 0
end
begin
    v12 = __const("IO")
    v8868 = __foreign_send(v12, "select")
rescue StandardError, SystemStackError
    v8870 = 0
end
begin
    v13 = Object
    v8872 = __foreign_send(v13, "select")
rescue StandardError, SystemStackError
    v8874 = 0
end
begin
    v14 = __const("Object::File")
    v8876 = __foreign_send(v14, "select")
rescue StandardError, SystemStackError
    v8878 = 0
end
begin
    v8880 = __foreign_static("Kernel", "select")
rescue StandardError, SystemStackError
    v8882 = 0
end
begin
    v8884 = __foreign_static("Process", "select")
rescue StandardError, SystemStackError
    v8886 = 0
end
begin
    v8888 = __foreign_static("File", "select")
rescue StandardError, SystemStackError
    v8890 = 0
end
begin
    v8892 = __foreign_static("IO", "select")
rescue StandardError, SystemStackError
    v8894 = 0
end
begin
    v8896 = __foreign_static("Dir", "select")
rescue StandardError, SystemStackError
    v8898 = 0
end
begin
    v8900 = __foreign_static("Object", "select")
rescue StandardError, SystemStackError
    v8902 = 0
end
begin
    v8904 = __foreign_static("Object\\File", "select")
rescue StandardError, SystemStackError
    v8906 = 0
end
begin
    v8908 = __foreign("select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8910 = 0
end
begin
    v8912 = __foreign_send("rm", "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8914 = 0
end
begin
    v8916 = __foreign_send(nil, "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8918 = 0
end
begin
    v8920 = __foreign_send(1, "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8922 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v8924 = __foreign_send(v7, "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8926 = 0
end
begin
    v8 = self
    v8928 = __foreign_send(self, "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8930 = 0
end
begin
    v9 = __const("Kernel")
    v8932 = __foreign_send(v9, "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8934 = 0
end
begin
    v10 = __const("Process")
    v8936 = __foreign_send(v10, "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8938 = 0
end
begin
    v11 = __const("File")
    v8940 = __foreign_send(v11, "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8942 = 0
end
begin
    v12 = __const("IO")
    v8944 = __foreign_send(v12, "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8946 = 0
end
begin
    v13 = Object
    v8948 = __foreign_send(v13, "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8950 = 0
end
begin
    v14 = __const("Object::File")
    v8952 = __foreign_send(v14, "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8954 = 0
end
begin
    v8956 = __foreign_static("Kernel", "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8958 = 0
end
begin
    v8960 = __foreign_static("Process", "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8962 = 0
end
begin
    v8964 = __foreign_static("File", "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8966 = 0
end
begin
    v8968 = __foreign_static("IO", "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8970 = 0
end
begin
    v8972 = __foreign_static("Dir", "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8974 = 0
end
begin
    v8976 = __foreign_static("Object", "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8978 = 0
end
begin
    v8980 = __foreign_static("Object\\File", "select", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8982 = 0
end
begin
    v8984 = __foreign("select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8986 = 0
end
begin
    v8988 = __foreign_send("rm", "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8990 = 0
end
begin
    v8992 = __foreign_send(nil, "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8994 = 0
end
begin
    v8996 = __foreign_send(1, "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v8998 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9000 = __foreign_send(v7, "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9002 = 0
end
begin
    v8 = self
    v9004 = __foreign_send(self, "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9006 = 0
end
begin
    v9 = __const("Kernel")
    v9008 = __foreign_send(v9, "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9010 = 0
end
begin
    v10 = __const("Process")
    v9012 = __foreign_send(v10, "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9014 = 0
end
begin
    v11 = __const("File")
    v9016 = __foreign_send(v11, "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9018 = 0
end
begin
    v12 = __const("IO")
    v9020 = __foreign_send(v12, "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9022 = 0
end
begin
    v13 = Object
    v9024 = __foreign_send(v13, "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9026 = 0
end
begin
    v14 = __const("Object::File")
    v9028 = __foreign_send(v14, "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9030 = 0
end
begin
    v9032 = __foreign_static("Kernel", "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9034 = 0
end
begin
    v9036 = __foreign_static("Process", "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9038 = 0
end
begin
    v9040 = __foreign_static("File", "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9042 = 0
end
begin
    v9044 = __foreign_static("IO", "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9046 = 0
end
begin
    v9048 = __foreign_static("Dir", "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9050 = 0
end
begin
    v9052 = __foreign_static("Object", "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9054 = 0
end
begin
    v9056 = __foreign_static("Object\\File", "select", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9058 = 0
end
begin
    v9060 = __foreign("select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9062 = 0
end
begin
    v9064 = __foreign_send("rm", "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9066 = 0
end
begin
    v9068 = __foreign_send(nil, "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9070 = 0
end
begin
    v9072 = __foreign_send(1, "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9074 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9076 = __foreign_send(v7, "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9078 = 0
end
begin
    v8 = self
    v9080 = __foreign_send(self, "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9082 = 0
end
begin
    v9 = __const("Kernel")
    v9084 = __foreign_send(v9, "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9086 = 0
end
begin
    v10 = __const("Process")
    v9088 = __foreign_send(v10, "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9090 = 0
end
begin
    v11 = __const("File")
    v9092 = __foreign_send(v11, "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9094 = 0
end
begin
    v12 = __const("IO")
    v9096 = __foreign_send(v12, "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9098 = 0
end
begin
    v13 = Object
    v9100 = __foreign_send(v13, "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9102 = 0
end
begin
    v14 = __const("Object::File")
    v9104 = __foreign_send(v14, "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9106 = 0
end
begin
    v9108 = __foreign_static("Kernel", "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9110 = 0
end
begin
    v9112 = __foreign_static("Process", "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9114 = 0
end
begin
    v9116 = __foreign_static("File", "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9118 = 0
end
begin
    v9120 = __foreign_static("IO", "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9122 = 0
end
begin
    v9124 = __foreign_static("Dir", "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9126 = 0
end
begin
    v9128 = __foreign_static("Object", "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9130 = 0
end
begin
    v9132 = __foreign_static("Object\\File", "select", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9134 = 0
end
begin
    v9136 = __foreign("select", "TERM", 1)
rescue StandardError, SystemStackError
    v9138 = 0
end
begin
    v9140 = __foreign_send("rm", "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9142 = 0
end
begin
    v9144 = __foreign_send(nil, "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9146 = 0
end
begin
    v9148 = __foreign_send(1, "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9150 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9152 = __foreign_send(v7, "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9154 = 0
end
begin
    v8 = self
    v9156 = __foreign_send(self, "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9158 = 0
end
begin
    v9 = __const("Kernel")
    v9160 = __foreign_send(v9, "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9162 = 0
end
begin
    v10 = __const("Process")
    v9164 = __foreign_send(v10, "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9166 = 0
end
begin
    v11 = __const("File")
    v9168 = __foreign_send(v11, "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9170 = 0
end
begin
    v12 = __const("IO")
    v9172 = __foreign_send(v12, "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9174 = 0
end
begin
    v13 = Object
    v9176 = __foreign_send(v13, "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9178 = 0
end
begin
    v14 = __const("Object::File")
    v9180 = __foreign_send(v14, "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9182 = 0
end
begin
    v9184 = __foreign_static("Kernel", "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9186 = 0
end
begin
    v9188 = __foreign_static("Process", "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9190 = 0
end
begin
    v9192 = __foreign_static("File", "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9194 = 0
end
begin
    v9196 = __foreign_static("IO", "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9198 = 0
end
begin
    v9200 = __foreign_static("Dir", "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9202 = 0
end
begin
    v9204 = __foreign_static("Object", "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9206 = 0
end
begin
    v9208 = __foreign_static("Object\\File", "select", "TERM", 1)
rescue StandardError, SystemStackError
    v9210 = 0
end
begin
    v9212 = __foreign("send")
rescue StandardError, SystemStackError
    v9214 = 0
end
begin
    v9216 = __foreign_send("rm", "send")
rescue StandardError, SystemStackError
    v9218 = 0
end
begin
    v9220 = __foreign_send(nil, "send")
rescue StandardError, SystemStackError
    v9222 = 0
end
begin
    v9224 = __foreign_send(1, "send")
rescue StandardError, SystemStackError
    v9226 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9228 = __foreign_send(v7, "send")
rescue StandardError, SystemStackError
    v9230 = 0
end
begin
    v8 = self
    v9232 = __foreign_send(self, "send")
rescue StandardError, SystemStackError
    v9234 = 0
end
begin
    v9 = __const("Kernel")
    v9236 = __foreign_send(v9, "send")
rescue StandardError, SystemStackError
    v9238 = 0
end
begin
    v10 = __const("Process")
    v9240 = __foreign_send(v10, "send")
rescue StandardError, SystemStackError
    v9242 = 0
end
begin
    v11 = __const("File")
    v9244 = __foreign_send(v11, "send")
rescue StandardError, SystemStackError
    v9246 = 0
end
begin
    v12 = __const("IO")
    v9248 = __foreign_send(v12, "send")
rescue StandardError, SystemStackError
    v9250 = 0
end
begin
    v13 = Object
    v9252 = __foreign_send(v13, "send")
rescue StandardError, SystemStackError
    v9254 = 0
end
begin
    v14 = __const("Object::File")
    v9256 = __foreign_send(v14, "send")
rescue StandardError, SystemStackError
    v9258 = 0
end
begin
    v9260 = __foreign_static("Kernel", "send")
rescue StandardError, SystemStackError
    v9262 = 0
end
begin
    v9264 = __foreign_static("Process", "send")
rescue StandardError, SystemStackError
    v9266 = 0
end
begin
    v9268 = __foreign_static("File", "send")
rescue StandardError, SystemStackError
    v9270 = 0
end
begin
    v9272 = __foreign_static("IO", "send")
rescue StandardError, SystemStackError
    v9274 = 0
end
begin
    v9276 = __foreign_static("Dir", "send")
rescue StandardError, SystemStackError
    v9278 = 0
end
begin
    v9280 = __foreign_static("Object", "send")
rescue StandardError, SystemStackError
    v9282 = 0
end
begin
    v9284 = __foreign_static("Object\\File", "send")
rescue StandardError, SystemStackError
    v9286 = 0
end
begin
    v9288 = __foreign("send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9290 = 0
end
begin
    v9292 = __foreign_send("rm", "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9294 = 0
end
begin
    v9296 = __foreign_send(nil, "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9298 = 0
end
begin
    v9300 = __foreign_send(1, "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9302 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9304 = __foreign_send(v7, "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9306 = 0
end
begin
    v8 = self
    v9308 = __foreign_send(self, "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9310 = 0
end
begin
    v9 = __const("Kernel")
    v9312 = __foreign_send(v9, "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9314 = 0
end
begin
    v10 = __const("Process")
    v9316 = __foreign_send(v10, "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9318 = 0
end
begin
    v11 = __const("File")
    v9320 = __foreign_send(v11, "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9322 = 0
end
begin
    v12 = __const("IO")
    v9324 = __foreign_send(v12, "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9326 = 0
end
begin
    v13 = Object
    v9328 = __foreign_send(v13, "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9330 = 0
end
begin
    v14 = __const("Object::File")
    v9332 = __foreign_send(v14, "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9334 = 0
end
begin
    v9336 = __foreign_static("Kernel", "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9338 = 0
end
begin
    v9340 = __foreign_static("Process", "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9342 = 0
end
begin
    v9344 = __foreign_static("File", "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9346 = 0
end
begin
    v9348 = __foreign_static("IO", "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9350 = 0
end
begin
    v9352 = __foreign_static("Dir", "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9354 = 0
end
begin
    v9356 = __foreign_static("Object", "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9358 = 0
end
begin
    v9360 = __foreign_static("Object\\File", "send", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9362 = 0
end
begin
    v9364 = __foreign("send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9366 = 0
end
begin
    v9368 = __foreign_send("rm", "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9370 = 0
end
begin
    v9372 = __foreign_send(nil, "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9374 = 0
end
begin
    v9376 = __foreign_send(1, "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9378 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9380 = __foreign_send(v7, "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9382 = 0
end
begin
    v8 = self
    v9384 = __foreign_send(self, "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9386 = 0
end
begin
    v9 = __const("Kernel")
    v9388 = __foreign_send(v9, "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9390 = 0
end
begin
    v10 = __const("Process")
    v9392 = __foreign_send(v10, "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9394 = 0
end
begin
    v11 = __const("File")
    v9396 = __foreign_send(v11, "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9398 = 0
end
begin
    v12 = __const("IO")
    v9400 = __foreign_send(v12, "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9402 = 0
end
begin
    v13 = Object
    v9404 = __foreign_send(v13, "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9406 = 0
end
begin
    v14 = __const("Object::File")
    v9408 = __foreign_send(v14, "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9410 = 0
end
begin
    v9412 = __foreign_static("Kernel", "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9414 = 0
end
begin
    v9416 = __foreign_static("Process", "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9418 = 0
end
begin
    v9420 = __foreign_static("File", "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9422 = 0
end
begin
    v9424 = __foreign_static("IO", "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9426 = 0
end
begin
    v9428 = __foreign_static("Dir", "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9430 = 0
end
begin
    v9432 = __foreign_static("Object", "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9434 = 0
end
begin
    v9436 = __foreign_static("Object\\File", "send", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9438 = 0
end
begin
    v9440 = __foreign("send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9442 = 0
end
begin
    v9444 = __foreign_send("rm", "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9446 = 0
end
begin
    v9448 = __foreign_send(nil, "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9450 = 0
end
begin
    v9452 = __foreign_send(1, "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9454 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9456 = __foreign_send(v7, "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9458 = 0
end
begin
    v8 = self
    v9460 = __foreign_send(self, "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9462 = 0
end
begin
    v9 = __const("Kernel")
    v9464 = __foreign_send(v9, "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9466 = 0
end
begin
    v10 = __const("Process")
    v9468 = __foreign_send(v10, "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9470 = 0
end
begin
    v11 = __const("File")
    v9472 = __foreign_send(v11, "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9474 = 0
end
begin
    v12 = __const("IO")
    v9476 = __foreign_send(v12, "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9478 = 0
end
begin
    v13 = Object
    v9480 = __foreign_send(v13, "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9482 = 0
end
begin
    v14 = __const("Object::File")
    v9484 = __foreign_send(v14, "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9486 = 0
end
begin
    v9488 = __foreign_static("Kernel", "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9490 = 0
end
begin
    v9492 = __foreign_static("Process", "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9494 = 0
end
begin
    v9496 = __foreign_static("File", "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9498 = 0
end
begin
    v9500 = __foreign_static("IO", "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9502 = 0
end
begin
    v9504 = __foreign_static("Dir", "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9506 = 0
end
begin
    v9508 = __foreign_static("Object", "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9510 = 0
end
begin
    v9512 = __foreign_static("Object\\File", "send", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9514 = 0
end
begin
    v9516 = __foreign("send", "TERM", 1)
rescue StandardError, SystemStackError
    v9518 = 0
end
begin
    v9520 = __foreign_send("rm", "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9522 = 0
end
begin
    v9524 = __foreign_send(nil, "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9526 = 0
end
begin
    v9528 = __foreign_send(1, "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9530 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9532 = __foreign_send(v7, "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9534 = 0
end
begin
    v8 = self
    v9536 = __foreign_send(self, "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9538 = 0
end
begin
    v9 = __const("Kernel")
    v9540 = __foreign_send(v9, "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9542 = 0
end
begin
    v10 = __const("Process")
    v9544 = __foreign_send(v10, "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9546 = 0
end
begin
    v11 = __const("File")
    v9548 = __foreign_send(v11, "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9550 = 0
end
begin
    v12 = __const("IO")
    v9552 = __foreign_send(v12, "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9554 = 0
end
begin
    v13 = Object
    v9556 = __foreign_send(v13, "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9558 = 0
end
begin
    v14 = __const("Object::File")
    v9560 = __foreign_send(v14, "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9562 = 0
end
begin
    v9564 = __foreign_static("Kernel", "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9566 = 0
end
begin
    v9568 = __foreign_static("Process", "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9570 = 0
end
begin
    v9572 = __foreign_static("File", "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9574 = 0
end
begin
    v9576 = __foreign_static("IO", "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9578 = 0
end
begin
    v9580 = __foreign_static("Dir", "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9582 = 0
end
begin
    v9584 = __foreign_static("Object", "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9586 = 0
end
begin
    v9588 = __foreign_static("Object\\File", "send", "TERM", 1)
rescue StandardError, SystemStackError
    v9590 = 0
end
begin
    v9592 = __foreign("__send__")
rescue StandardError, SystemStackError
    v9594 = 0
end
begin
    v9596 = __foreign_send("rm", "__send__")
rescue StandardError, SystemStackError
    v9598 = 0
end
begin
    v9600 = __foreign_send(nil, "__send__")
rescue StandardError, SystemStackError
    v9602 = 0
end
begin
    v9604 = __foreign_send(1, "__send__")
rescue StandardError, SystemStackError
    v9606 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9608 = __foreign_send(v7, "__send__")
rescue StandardError, SystemStackError
    v9610 = 0
end
begin
    v8 = self
    v9612 = __foreign_send(self, "__send__")
rescue StandardError, SystemStackError
    v9614 = 0
end
begin
    v9 = __const("Kernel")
    v9616 = __foreign_send(v9, "__send__")
rescue StandardError, SystemStackError
    v9618 = 0
end
begin
    v10 = __const("Process")
    v9620 = __foreign_send(v10, "__send__")
rescue StandardError, SystemStackError
    v9622 = 0
end
begin
    v11 = __const("File")
    v9624 = __foreign_send(v11, "__send__")
rescue StandardError, SystemStackError
    v9626 = 0
end
begin
    v12 = __const("IO")
    v9628 = __foreign_send(v12, "__send__")
rescue StandardError, SystemStackError
    v9630 = 0
end
begin
    v13 = Object
    v9632 = __foreign_send(v13, "__send__")
rescue StandardError, SystemStackError
    v9634 = 0
end
begin
    v14 = __const("Object::File")
    v9636 = __foreign_send(v14, "__send__")
rescue StandardError, SystemStackError
    v9638 = 0
end
begin
    v9640 = __foreign_static("Kernel", "__send__")
rescue StandardError, SystemStackError
    v9642 = 0
end
begin
    v9644 = __foreign_static("Process", "__send__")
rescue StandardError, SystemStackError
    v9646 = 0
end
begin
    v9648 = __foreign_static("File", "__send__")
rescue StandardError, SystemStackError
    v9650 = 0
end
begin
    v9652 = __foreign_static("IO", "__send__")
rescue StandardError, SystemStackError
    v9654 = 0
end
begin
    v9656 = __foreign_static("Dir", "__send__")
rescue StandardError, SystemStackError
    v9658 = 0
end
begin
    v9660 = __foreign_static("Object", "__send__")
rescue StandardError, SystemStackError
    v9662 = 0
end
begin
    v9664 = __foreign_static("Object\\File", "__send__")
rescue StandardError, SystemStackError
    v9666 = 0
end
begin
    v9668 = __foreign("__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9670 = 0
end
begin
    v9672 = __foreign_send("rm", "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9674 = 0
end
begin
    v9676 = __foreign_send(nil, "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9678 = 0
end
begin
    v9680 = __foreign_send(1, "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9682 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9684 = __foreign_send(v7, "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9686 = 0
end
begin
    v8 = self
    v9688 = __foreign_send(self, "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9690 = 0
end
begin
    v9 = __const("Kernel")
    v9692 = __foreign_send(v9, "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9694 = 0
end
begin
    v10 = __const("Process")
    v9696 = __foreign_send(v10, "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9698 = 0
end
begin
    v11 = __const("File")
    v9700 = __foreign_send(v11, "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9702 = 0
end
begin
    v12 = __const("IO")
    v9704 = __foreign_send(v12, "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9706 = 0
end
begin
    v13 = Object
    v9708 = __foreign_send(v13, "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9710 = 0
end
begin
    v14 = __const("Object::File")
    v9712 = __foreign_send(v14, "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9714 = 0
end
begin
    v9716 = __foreign_static("Kernel", "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9718 = 0
end
begin
    v9720 = __foreign_static("Process", "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9722 = 0
end
begin
    v9724 = __foreign_static("File", "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9726 = 0
end
begin
    v9728 = __foreign_static("IO", "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9730 = 0
end
begin
    v9732 = __foreign_static("Dir", "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9734 = 0
end
begin
    v9736 = __foreign_static("Object", "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9738 = 0
end
begin
    v9740 = __foreign_static("Object\\File", "__send__", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9742 = 0
end
begin
    v9744 = __foreign("__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9746 = 0
end
begin
    v9748 = __foreign_send("rm", "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9750 = 0
end
begin
    v9752 = __foreign_send(nil, "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9754 = 0
end
begin
    v9756 = __foreign_send(1, "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9758 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9760 = __foreign_send(v7, "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9762 = 0
end
begin
    v8 = self
    v9764 = __foreign_send(self, "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9766 = 0
end
begin
    v9 = __const("Kernel")
    v9768 = __foreign_send(v9, "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9770 = 0
end
begin
    v10 = __const("Process")
    v9772 = __foreign_send(v10, "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9774 = 0
end
begin
    v11 = __const("File")
    v9776 = __foreign_send(v11, "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9778 = 0
end
begin
    v12 = __const("IO")
    v9780 = __foreign_send(v12, "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9782 = 0
end
begin
    v13 = Object
    v9784 = __foreign_send(v13, "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9786 = 0
end
begin
    v14 = __const("Object::File")
    v9788 = __foreign_send(v14, "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9790 = 0
end
begin
    v9792 = __foreign_static("Kernel", "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9794 = 0
end
begin
    v9796 = __foreign_static("Process", "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9798 = 0
end
begin
    v9800 = __foreign_static("File", "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9802 = 0
end
begin
    v9804 = __foreign_static("IO", "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9806 = 0
end
begin
    v9808 = __foreign_static("Dir", "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9810 = 0
end
begin
    v9812 = __foreign_static("Object", "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9814 = 0
end
begin
    v9816 = __foreign_static("Object\\File", "__send__", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9818 = 0
end
begin
    v9820 = __foreign("__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9822 = 0
end
begin
    v9824 = __foreign_send("rm", "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9826 = 0
end
begin
    v9828 = __foreign_send(nil, "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9830 = 0
end
begin
    v9832 = __foreign_send(1, "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9834 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9836 = __foreign_send(v7, "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9838 = 0
end
begin
    v8 = self
    v9840 = __foreign_send(self, "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9842 = 0
end
begin
    v9 = __const("Kernel")
    v9844 = __foreign_send(v9, "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9846 = 0
end
begin
    v10 = __const("Process")
    v9848 = __foreign_send(v10, "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9850 = 0
end
begin
    v11 = __const("File")
    v9852 = __foreign_send(v11, "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9854 = 0
end
begin
    v12 = __const("IO")
    v9856 = __foreign_send(v12, "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9858 = 0
end
begin
    v13 = Object
    v9860 = __foreign_send(v13, "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9862 = 0
end
begin
    v14 = __const("Object::File")
    v9864 = __foreign_send(v14, "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9866 = 0
end
begin
    v9868 = __foreign_static("Kernel", "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9870 = 0
end
begin
    v9872 = __foreign_static("Process", "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9874 = 0
end
begin
    v9876 = __foreign_static("File", "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9878 = 0
end
begin
    v9880 = __foreign_static("IO", "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9882 = 0
end
begin
    v9884 = __foreign_static("Dir", "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9886 = 0
end
begin
    v9888 = __foreign_static("Object", "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9890 = 0
end
begin
    v9892 = __foreign_static("Object\\File", "__send__", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v9894 = 0
end
begin
    v9896 = __foreign("__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9898 = 0
end
begin
    v9900 = __foreign_send("rm", "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9902 = 0
end
begin
    v9904 = __foreign_send(nil, "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9906 = 0
end
begin
    v9908 = __foreign_send(1, "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9910 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9912 = __foreign_send(v7, "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9914 = 0
end
begin
    v8 = self
    v9916 = __foreign_send(self, "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9918 = 0
end
begin
    v9 = __const("Kernel")
    v9920 = __foreign_send(v9, "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9922 = 0
end
begin
    v10 = __const("Process")
    v9924 = __foreign_send(v10, "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9926 = 0
end
begin
    v11 = __const("File")
    v9928 = __foreign_send(v11, "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9930 = 0
end
begin
    v12 = __const("IO")
    v9932 = __foreign_send(v12, "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9934 = 0
end
begin
    v13 = Object
    v9936 = __foreign_send(v13, "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9938 = 0
end
begin
    v14 = __const("Object::File")
    v9940 = __foreign_send(v14, "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9942 = 0
end
begin
    v9944 = __foreign_static("Kernel", "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9946 = 0
end
begin
    v9948 = __foreign_static("Process", "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9950 = 0
end
begin
    v9952 = __foreign_static("File", "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9954 = 0
end
begin
    v9956 = __foreign_static("IO", "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9958 = 0
end
begin
    v9960 = __foreign_static("Dir", "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9962 = 0
end
begin
    v9964 = __foreign_static("Object", "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9966 = 0
end
begin
    v9968 = __foreign_static("Object\\File", "__send__", "TERM", 1)
rescue StandardError, SystemStackError
    v9970 = 0
end
begin
    v9972 = __foreign("spawn")
rescue StandardError, SystemStackError
    v9974 = 0
end
begin
    v9976 = __foreign_send("rm", "spawn")
rescue StandardError, SystemStackError
    v9978 = 0
end
begin
    v9980 = __foreign_send(nil, "spawn")
rescue StandardError, SystemStackError
    v9982 = 0
end
begin
    v9984 = __foreign_send(1, "spawn")
rescue StandardError, SystemStackError
    v9986 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v9988 = __foreign_send(v7, "spawn")
rescue StandardError, SystemStackError
    v9990 = 0
end
begin
    v8 = self
    v9992 = __foreign_send(self, "spawn")
rescue StandardError, SystemStackError
    v9994 = 0
end
begin
    v9 = __const("Kernel")
    v9996 = __foreign_send(v9, "spawn")
rescue StandardError, SystemStackError
    v9998 = 0
end
begin
    v10 = __const("Process")
    v10000 = __foreign_send(v10, "spawn")
rescue StandardError, SystemStackError
    v10002 = 0
end
begin
    v11 = __const("File")
    v10004 = __foreign_send(v11, "spawn")
rescue StandardError, SystemStackError
    v10006 = 0
end
begin
    v12 = __const("IO")
    v10008 = __foreign_send(v12, "spawn")
rescue StandardError, SystemStackError
    v10010 = 0
end
begin
    v13 = Object
    v10012 = __foreign_send(v13, "spawn")
rescue StandardError, SystemStackError
    v10014 = 0
end
begin
    v14 = __const("Object::File")
    v10016 = __foreign_send(v14, "spawn")
rescue StandardError, SystemStackError
    v10018 = 0
end
begin
    v10020 = __foreign_static("Kernel", "spawn")
rescue StandardError, SystemStackError
    v10022 = 0
end
begin
    v10024 = __foreign_static("Process", "spawn")
rescue StandardError, SystemStackError
    v10026 = 0
end
begin
    v10028 = __foreign_static("File", "spawn")
rescue StandardError, SystemStackError
    v10030 = 0
end
begin
    v10032 = __foreign_static("IO", "spawn")
rescue StandardError, SystemStackError
    v10034 = 0
end
begin
    v10036 = __foreign_static("Dir", "spawn")
rescue StandardError, SystemStackError
    v10038 = 0
end
begin
    v10040 = __foreign_static("Object", "spawn")
rescue StandardError, SystemStackError
    v10042 = 0
end
begin
    v10044 = __foreign_static("Object\\File", "spawn")
rescue StandardError, SystemStackError
    v10046 = 0
end
begin
    v10048 = __foreign("spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10050 = 0
end
begin
    v10052 = __foreign_send("rm", "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10054 = 0
end
begin
    v10056 = __foreign_send(nil, "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10058 = 0
end
begin
    v10060 = __foreign_send(1, "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10062 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10064 = __foreign_send(v7, "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10066 = 0
end
begin
    v8 = self
    v10068 = __foreign_send(self, "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10070 = 0
end
begin
    v9 = __const("Kernel")
    v10072 = __foreign_send(v9, "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10074 = 0
end
begin
    v10 = __const("Process")
    v10076 = __foreign_send(v10, "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10078 = 0
end
begin
    v11 = __const("File")
    v10080 = __foreign_send(v11, "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10082 = 0
end
begin
    v12 = __const("IO")
    v10084 = __foreign_send(v12, "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10086 = 0
end
begin
    v13 = Object
    v10088 = __foreign_send(v13, "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10090 = 0
end
begin
    v14 = __const("Object::File")
    v10092 = __foreign_send(v14, "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10094 = 0
end
begin
    v10096 = __foreign_static("Kernel", "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10098 = 0
end
begin
    v10100 = __foreign_static("Process", "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10102 = 0
end
begin
    v10104 = __foreign_static("File", "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10106 = 0
end
begin
    v10108 = __foreign_static("IO", "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10110 = 0
end
begin
    v10112 = __foreign_static("Dir", "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10114 = 0
end
begin
    v10116 = __foreign_static("Object", "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10118 = 0
end
begin
    v10120 = __foreign_static("Object\\File", "spawn", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10122 = 0
end
begin
    v10124 = __foreign("spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10126 = 0
end
begin
    v10128 = __foreign_send("rm", "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10130 = 0
end
begin
    v10132 = __foreign_send(nil, "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10134 = 0
end
begin
    v10136 = __foreign_send(1, "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10138 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10140 = __foreign_send(v7, "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10142 = 0
end
begin
    v8 = self
    v10144 = __foreign_send(self, "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10146 = 0
end
begin
    v9 = __const("Kernel")
    v10148 = __foreign_send(v9, "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10150 = 0
end
begin
    v10 = __const("Process")
    v10152 = __foreign_send(v10, "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10154 = 0
end
begin
    v11 = __const("File")
    v10156 = __foreign_send(v11, "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10158 = 0
end
begin
    v12 = __const("IO")
    v10160 = __foreign_send(v12, "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10162 = 0
end
begin
    v13 = Object
    v10164 = __foreign_send(v13, "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10166 = 0
end
begin
    v14 = __const("Object::File")
    v10168 = __foreign_send(v14, "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10170 = 0
end
begin
    v10172 = __foreign_static("Kernel", "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10174 = 0
end
begin
    v10176 = __foreign_static("Process", "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10178 = 0
end
begin
    v10180 = __foreign_static("File", "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10182 = 0
end
begin
    v10184 = __foreign_static("IO", "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10186 = 0
end
begin
    v10188 = __foreign_static("Dir", "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10190 = 0
end
begin
    v10192 = __foreign_static("Object", "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10194 = 0
end
begin
    v10196 = __foreign_static("Object\\File", "spawn", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10198 = 0
end
begin
    v10200 = __foreign("spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10202 = 0
end
begin
    v10204 = __foreign_send("rm", "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10206 = 0
end
begin
    v10208 = __foreign_send(nil, "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10210 = 0
end
begin
    v10212 = __foreign_send(1, "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10214 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10216 = __foreign_send(v7, "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10218 = 0
end
begin
    v8 = self
    v10220 = __foreign_send(self, "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10222 = 0
end
begin
    v9 = __const("Kernel")
    v10224 = __foreign_send(v9, "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10226 = 0
end
begin
    v10 = __const("Process")
    v10228 = __foreign_send(v10, "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10230 = 0
end
begin
    v11 = __const("File")
    v10232 = __foreign_send(v11, "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10234 = 0
end
begin
    v12 = __const("IO")
    v10236 = __foreign_send(v12, "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10238 = 0
end
begin
    v13 = Object
    v10240 = __foreign_send(v13, "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10242 = 0
end
begin
    v14 = __const("Object::File")
    v10244 = __foreign_send(v14, "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10246 = 0
end
begin
    v10248 = __foreign_static("Kernel", "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10250 = 0
end
begin
    v10252 = __foreign_static("Process", "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10254 = 0
end
begin
    v10256 = __foreign_static("File", "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10258 = 0
end
begin
    v10260 = __foreign_static("IO", "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10262 = 0
end
begin
    v10264 = __foreign_static("Dir", "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10266 = 0
end
begin
    v10268 = __foreign_static("Object", "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10270 = 0
end
begin
    v10272 = __foreign_static("Object\\File", "spawn", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10274 = 0
end
begin
    v10276 = __foreign("spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10278 = 0
end
begin
    v10280 = __foreign_send("rm", "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10282 = 0
end
begin
    v10284 = __foreign_send(nil, "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10286 = 0
end
begin
    v10288 = __foreign_send(1, "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10290 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10292 = __foreign_send(v7, "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10294 = 0
end
begin
    v8 = self
    v10296 = __foreign_send(self, "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10298 = 0
end
begin
    v9 = __const("Kernel")
    v10300 = __foreign_send(v9, "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10302 = 0
end
begin
    v10 = __const("Process")
    v10304 = __foreign_send(v10, "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10306 = 0
end
begin
    v11 = __const("File")
    v10308 = __foreign_send(v11, "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10310 = 0
end
begin
    v12 = __const("IO")
    v10312 = __foreign_send(v12, "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10314 = 0
end
begin
    v13 = Object
    v10316 = __foreign_send(v13, "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10318 = 0
end
begin
    v14 = __const("Object::File")
    v10320 = __foreign_send(v14, "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10322 = 0
end
begin
    v10324 = __foreign_static("Kernel", "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10326 = 0
end
begin
    v10328 = __foreign_static("Process", "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10330 = 0
end
begin
    v10332 = __foreign_static("File", "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10334 = 0
end
begin
    v10336 = __foreign_static("IO", "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10338 = 0
end
begin
    v10340 = __foreign_static("Dir", "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10342 = 0
end
begin
    v10344 = __foreign_static("Object", "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10346 = 0
end
begin
    v10348 = __foreign_static("Object\\File", "spawn", "TERM", 1)
rescue StandardError, SystemStackError
    v10350 = 0
end
begin
    v10352 = __foreign("syscall")
rescue StandardError, SystemStackError
    v10354 = 0
end
begin
    v10356 = __foreign_send("rm", "syscall")
rescue StandardError, SystemStackError
    v10358 = 0
end
begin
    v10360 = __foreign_send(nil, "syscall")
rescue StandardError, SystemStackError
    v10362 = 0
end
begin
    v10364 = __foreign_send(1, "syscall")
rescue StandardError, SystemStackError
    v10366 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10368 = __foreign_send(v7, "syscall")
rescue StandardError, SystemStackError
    v10370 = 0
end
begin
    v8 = self
    v10372 = __foreign_send(self, "syscall")
rescue StandardError, SystemStackError
    v10374 = 0
end
begin
    v9 = __const("Kernel")
    v10376 = __foreign_send(v9, "syscall")
rescue StandardError, SystemStackError
    v10378 = 0
end
begin
    v10 = __const("Process")
    v10380 = __foreign_send(v10, "syscall")
rescue StandardError, SystemStackError
    v10382 = 0
end
begin
    v11 = __const("File")
    v10384 = __foreign_send(v11, "syscall")
rescue StandardError, SystemStackError
    v10386 = 0
end
begin
    v12 = __const("IO")
    v10388 = __foreign_send(v12, "syscall")
rescue StandardError, SystemStackError
    v10390 = 0
end
begin
    v13 = Object
    v10392 = __foreign_send(v13, "syscall")
rescue StandardError, SystemStackError
    v10394 = 0
end
begin
    v14 = __const("Object::File")
    v10396 = __foreign_send(v14, "syscall")
rescue StandardError, SystemStackError
    v10398 = 0
end
begin
    v10400 = __foreign_static("Kernel", "syscall")
rescue StandardError, SystemStackError
    v10402 = 0
end
begin
    v10404 = __foreign_static("Process", "syscall")
rescue StandardError, SystemStackError
    v10406 = 0
end
begin
    v10408 = __foreign_static("File", "syscall")
rescue StandardError, SystemStackError
    v10410 = 0
end
begin
    v10412 = __foreign_static("IO", "syscall")
rescue StandardError, SystemStackError
    v10414 = 0
end
begin
    v10416 = __foreign_static("Dir", "syscall")
rescue StandardError, SystemStackError
    v10418 = 0
end
begin
    v10420 = __foreign_static("Object", "syscall")
rescue StandardError, SystemStackError
    v10422 = 0
end
begin
    v10424 = __foreign_static("Object\\File", "syscall")
rescue StandardError, SystemStackError
    v10426 = 0
end
begin
    v10428 = __foreign("syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10430 = 0
end
begin
    v10432 = __foreign_send("rm", "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10434 = 0
end
begin
    v10436 = __foreign_send(nil, "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10438 = 0
end
begin
    v10440 = __foreign_send(1, "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10442 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10444 = __foreign_send(v7, "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10446 = 0
end
begin
    v8 = self
    v10448 = __foreign_send(self, "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10450 = 0
end
begin
    v9 = __const("Kernel")
    v10452 = __foreign_send(v9, "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10454 = 0
end
begin
    v10 = __const("Process")
    v10456 = __foreign_send(v10, "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10458 = 0
end
begin
    v11 = __const("File")
    v10460 = __foreign_send(v11, "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10462 = 0
end
begin
    v12 = __const("IO")
    v10464 = __foreign_send(v12, "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10466 = 0
end
begin
    v13 = Object
    v10468 = __foreign_send(v13, "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10470 = 0
end
begin
    v14 = __const("Object::File")
    v10472 = __foreign_send(v14, "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10474 = 0
end
begin
    v10476 = __foreign_static("Kernel", "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10478 = 0
end
begin
    v10480 = __foreign_static("Process", "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10482 = 0
end
begin
    v10484 = __foreign_static("File", "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10486 = 0
end
begin
    v10488 = __foreign_static("IO", "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10490 = 0
end
begin
    v10492 = __foreign_static("Dir", "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10494 = 0
end
begin
    v10496 = __foreign_static("Object", "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10498 = 0
end
begin
    v10500 = __foreign_static("Object\\File", "syscall", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10502 = 0
end
begin
    v10504 = __foreign("syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10506 = 0
end
begin
    v10508 = __foreign_send("rm", "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10510 = 0
end
begin
    v10512 = __foreign_send(nil, "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10514 = 0
end
begin
    v10516 = __foreign_send(1, "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10518 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10520 = __foreign_send(v7, "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10522 = 0
end
begin
    v8 = self
    v10524 = __foreign_send(self, "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10526 = 0
end
begin
    v9 = __const("Kernel")
    v10528 = __foreign_send(v9, "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10530 = 0
end
begin
    v10 = __const("Process")
    v10532 = __foreign_send(v10, "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10534 = 0
end
begin
    v11 = __const("File")
    v10536 = __foreign_send(v11, "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10538 = 0
end
begin
    v12 = __const("IO")
    v10540 = __foreign_send(v12, "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10542 = 0
end
begin
    v13 = Object
    v10544 = __foreign_send(v13, "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10546 = 0
end
begin
    v14 = __const("Object::File")
    v10548 = __foreign_send(v14, "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10550 = 0
end
begin
    v10552 = __foreign_static("Kernel", "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10554 = 0
end
begin
    v10556 = __foreign_static("Process", "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10558 = 0
end
begin
    v10560 = __foreign_static("File", "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10562 = 0
end
begin
    v10564 = __foreign_static("IO", "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10566 = 0
end
begin
    v10568 = __foreign_static("Dir", "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10570 = 0
end
begin
    v10572 = __foreign_static("Object", "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10574 = 0
end
begin
    v10576 = __foreign_static("Object\\File", "syscall", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10578 = 0
end
begin
    v10580 = __foreign("syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10582 = 0
end
begin
    v10584 = __foreign_send("rm", "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10586 = 0
end
begin
    v10588 = __foreign_send(nil, "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10590 = 0
end
begin
    v10592 = __foreign_send(1, "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10594 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10596 = __foreign_send(v7, "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10598 = 0
end
begin
    v8 = self
    v10600 = __foreign_send(self, "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10602 = 0
end
begin
    v9 = __const("Kernel")
    v10604 = __foreign_send(v9, "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10606 = 0
end
begin
    v10 = __const("Process")
    v10608 = __foreign_send(v10, "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10610 = 0
end
begin
    v11 = __const("File")
    v10612 = __foreign_send(v11, "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10614 = 0
end
begin
    v12 = __const("IO")
    v10616 = __foreign_send(v12, "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10618 = 0
end
begin
    v13 = Object
    v10620 = __foreign_send(v13, "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10622 = 0
end
begin
    v14 = __const("Object::File")
    v10624 = __foreign_send(v14, "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10626 = 0
end
begin
    v10628 = __foreign_static("Kernel", "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10630 = 0
end
begin
    v10632 = __foreign_static("Process", "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10634 = 0
end
begin
    v10636 = __foreign_static("File", "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10638 = 0
end
begin
    v10640 = __foreign_static("IO", "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10642 = 0
end
begin
    v10644 = __foreign_static("Dir", "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10646 = 0
end
begin
    v10648 = __foreign_static("Object", "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10650 = 0
end
begin
    v10652 = __foreign_static("Object\\File", "syscall", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10654 = 0
end
begin
    v10656 = __foreign("syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10658 = 0
end
begin
    v10660 = __foreign_send("rm", "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10662 = 0
end
begin
    v10664 = __foreign_send(nil, "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10666 = 0
end
begin
    v10668 = __foreign_send(1, "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10670 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10672 = __foreign_send(v7, "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10674 = 0
end
begin
    v8 = self
    v10676 = __foreign_send(self, "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10678 = 0
end
begin
    v9 = __const("Kernel")
    v10680 = __foreign_send(v9, "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10682 = 0
end
begin
    v10 = __const("Process")
    v10684 = __foreign_send(v10, "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10686 = 0
end
begin
    v11 = __const("File")
    v10688 = __foreign_send(v11, "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10690 = 0
end
begin
    v12 = __const("IO")
    v10692 = __foreign_send(v12, "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10694 = 0
end
begin
    v13 = Object
    v10696 = __foreign_send(v13, "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10698 = 0
end
begin
    v14 = __const("Object::File")
    v10700 = __foreign_send(v14, "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10702 = 0
end
begin
    v10704 = __foreign_static("Kernel", "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10706 = 0
end
begin
    v10708 = __foreign_static("Process", "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10710 = 0
end
begin
    v10712 = __foreign_static("File", "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10714 = 0
end
begin
    v10716 = __foreign_static("IO", "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10718 = 0
end
begin
    v10720 = __foreign_static("Dir", "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10722 = 0
end
begin
    v10724 = __foreign_static("Object", "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10726 = 0
end
begin
    v10728 = __foreign_static("Object\\File", "syscall", "TERM", 1)
rescue StandardError, SystemStackError
    v10730 = 0
end
begin
    v10732 = __foreign("system")
rescue StandardError, SystemStackError
    v10734 = 0
end
begin
    v10736 = __foreign_send("rm", "system")
rescue StandardError, SystemStackError
    v10738 = 0
end
begin
    v10740 = __foreign_send(nil, "system")
rescue StandardError, SystemStackError
    v10742 = 0
end
begin
    v10744 = __foreign_send(1, "system")
rescue StandardError, SystemStackError
    v10746 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10748 = __foreign_send(v7, "system")
rescue StandardError, SystemStackError
    v10750 = 0
end
begin
    v8 = self
    v10752 = __foreign_send(self, "system")
rescue StandardError, SystemStackError
    v10754 = 0
end
begin
    v9 = __const("Kernel")
    v10756 = __foreign_send(v9, "system")
rescue StandardError, SystemStackError
    v10758 = 0
end
begin
    v10 = __const("Process")
    v10760 = __foreign_send(v10, "system")
rescue StandardError, SystemStackError
    v10762 = 0
end
begin
    v11 = __const("File")
    v10764 = __foreign_send(v11, "system")
rescue StandardError, SystemStackError
    v10766 = 0
end
begin
    v12 = __const("IO")
    v10768 = __foreign_send(v12, "system")
rescue StandardError, SystemStackError
    v10770 = 0
end
begin
    v13 = Object
    v10772 = __foreign_send(v13, "system")
rescue StandardError, SystemStackError
    v10774 = 0
end
begin
    v14 = __const("Object::File")
    v10776 = __foreign_send(v14, "system")
rescue StandardError, SystemStackError
    v10778 = 0
end
begin
    v10780 = __foreign_static("Kernel", "system")
rescue StandardError, SystemStackError
    v10782 = 0
end
begin
    v10784 = __foreign_static("Process", "system")
rescue StandardError, SystemStackError
    v10786 = 0
end
begin
    v10788 = __foreign_static("File", "system")
rescue StandardError, SystemStackError
    v10790 = 0
end
begin
    v10792 = __foreign_static("IO", "system")
rescue StandardError, SystemStackError
    v10794 = 0
end
begin
    v10796 = __foreign_static("Dir", "system")
rescue StandardError, SystemStackError
    v10798 = 0
end
begin
    v10800 = __foreign_static("Object", "system")
rescue StandardError, SystemStackError
    v10802 = 0
end
begin
    v10804 = __foreign_static("Object\\File", "system")
rescue StandardError, SystemStackError
    v10806 = 0
end
begin
    v10808 = __foreign("system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10810 = 0
end
begin
    v10812 = __foreign_send("rm", "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10814 = 0
end
begin
    v10816 = __foreign_send(nil, "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10818 = 0
end
begin
    v10820 = __foreign_send(1, "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10822 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10824 = __foreign_send(v7, "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10826 = 0
end
begin
    v8 = self
    v10828 = __foreign_send(self, "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10830 = 0
end
begin
    v9 = __const("Kernel")
    v10832 = __foreign_send(v9, "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10834 = 0
end
begin
    v10 = __const("Process")
    v10836 = __foreign_send(v10, "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10838 = 0
end
begin
    v11 = __const("File")
    v10840 = __foreign_send(v11, "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10842 = 0
end
begin
    v12 = __const("IO")
    v10844 = __foreign_send(v12, "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10846 = 0
end
begin
    v13 = Object
    v10848 = __foreign_send(v13, "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10850 = 0
end
begin
    v14 = __const("Object::File")
    v10852 = __foreign_send(v14, "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10854 = 0
end
begin
    v10856 = __foreign_static("Kernel", "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10858 = 0
end
begin
    v10860 = __foreign_static("Process", "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10862 = 0
end
begin
    v10864 = __foreign_static("File", "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10866 = 0
end
begin
    v10868 = __foreign_static("IO", "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10870 = 0
end
begin
    v10872 = __foreign_static("Dir", "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10874 = 0
end
begin
    v10876 = __foreign_static("Object", "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10878 = 0
end
begin
    v10880 = __foreign_static("Object\\File", "system", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10882 = 0
end
begin
    v10884 = __foreign("system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10886 = 0
end
begin
    v10888 = __foreign_send("rm", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10890 = 0
end
begin
    v10892 = __foreign_send(nil, "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10894 = 0
end
begin
    v10896 = __foreign_send(1, "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10898 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10900 = __foreign_send(v7, "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10902 = 0
end
begin
    v8 = self
    v10904 = __foreign_send(self, "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10906 = 0
end
begin
    v9 = __const("Kernel")
    v10908 = __foreign_send(v9, "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10910 = 0
end
begin
    v10 = __const("Process")
    v10912 = __foreign_send(v10, "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10914 = 0
end
begin
    v11 = __const("File")
    v10916 = __foreign_send(v11, "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10918 = 0
end
begin
    v12 = __const("IO")
    v10920 = __foreign_send(v12, "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10922 = 0
end
begin
    v13 = Object
    v10924 = __foreign_send(v13, "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10926 = 0
end
begin
    v14 = __const("Object::File")
    v10928 = __foreign_send(v14, "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10930 = 0
end
begin
    v10932 = __foreign_static("Kernel", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10934 = 0
end
begin
    v10936 = __foreign_static("Process", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10938 = 0
end
begin
    v10940 = __foreign_static("File", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10942 = 0
end
begin
    v10944 = __foreign_static("IO", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10946 = 0
end
begin
    v10948 = __foreign_static("Dir", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10950 = 0
end
begin
    v10952 = __foreign_static("Object", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10954 = 0
end
begin
    v10956 = __foreign_static("Object\\File", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10958 = 0
end
begin
    v10960 = __foreign("system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10962 = 0
end
begin
    v10964 = __foreign_send("rm", "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10966 = 0
end
begin
    v10968 = __foreign_send(nil, "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10970 = 0
end
begin
    v10972 = __foreign_send(1, "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10974 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v10976 = __foreign_send(v7, "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10978 = 0
end
begin
    v8 = self
    v10980 = __foreign_send(self, "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10982 = 0
end
begin
    v9 = __const("Kernel")
    v10984 = __foreign_send(v9, "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10986 = 0
end
begin
    v10 = __const("Process")
    v10988 = __foreign_send(v10, "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10990 = 0
end
begin
    v11 = __const("File")
    v10992 = __foreign_send(v11, "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10994 = 0
end
begin
    v12 = __const("IO")
    v10996 = __foreign_send(v12, "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v10998 = 0
end
begin
    v13 = Object
    v11000 = __foreign_send(v13, "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11002 = 0
end
begin
    v14 = __const("Object::File")
    v11004 = __foreign_send(v14, "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11006 = 0
end
begin
    v11008 = __foreign_static("Kernel", "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11010 = 0
end
begin
    v11012 = __foreign_static("Process", "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11014 = 0
end
begin
    v11016 = __foreign_static("File", "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11018 = 0
end
begin
    v11020 = __foreign_static("IO", "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11022 = 0
end
begin
    v11024 = __foreign_static("Dir", "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11026 = 0
end
begin
    v11028 = __foreign_static("Object", "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11030 = 0
end
begin
    v11032 = __foreign_static("Object\\File", "system", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11034 = 0
end
begin
    v11036 = __foreign("system", "TERM", 1)
rescue StandardError, SystemStackError
    v11038 = 0
end
begin
    v11040 = __foreign_send("rm", "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11042 = 0
end
begin
    v11044 = __foreign_send(nil, "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11046 = 0
end
begin
    v11048 = __foreign_send(1, "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11050 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11052 = __foreign_send(v7, "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11054 = 0
end
begin
    v8 = self
    v11056 = __foreign_send(self, "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11058 = 0
end
begin
    v9 = __const("Kernel")
    v11060 = __foreign_send(v9, "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11062 = 0
end
begin
    v10 = __const("Process")
    v11064 = __foreign_send(v10, "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11066 = 0
end
begin
    v11 = __const("File")
    v11068 = __foreign_send(v11, "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11070 = 0
end
begin
    v12 = __const("IO")
    v11072 = __foreign_send(v12, "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11074 = 0
end
begin
    v13 = Object
    v11076 = __foreign_send(v13, "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11078 = 0
end
begin
    v14 = __const("Object::File")
    v11080 = __foreign_send(v14, "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11082 = 0
end
begin
    v11084 = __foreign_static("Kernel", "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11086 = 0
end
begin
    v11088 = __foreign_static("Process", "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11090 = 0
end
begin
    v11092 = __foreign_static("File", "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11094 = 0
end
begin
    v11096 = __foreign_static("IO", "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11098 = 0
end
begin
    v11100 = __foreign_static("Dir", "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11102 = 0
end
begin
    v11104 = __foreign_static("Object", "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11106 = 0
end
begin
    v11108 = __foreign_static("Object\\File", "system", "TERM", 1)
rescue StandardError, SystemStackError
    v11110 = 0
end
begin
    v11112 = __foreign("test")
rescue StandardError, SystemStackError
    v11114 = 0
end
begin
    v11116 = __foreign_send("rm", "test")
rescue StandardError, SystemStackError
    v11118 = 0
end
begin
    v11120 = __foreign_send(nil, "test")
rescue StandardError, SystemStackError
    v11122 = 0
end
begin
    v11124 = __foreign_send(1, "test")
rescue StandardError, SystemStackError
    v11126 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11128 = __foreign_send(v7, "test")
rescue StandardError, SystemStackError
    v11130 = 0
end
begin
    v8 = self
    v11132 = __foreign_send(self, "test")
rescue StandardError, SystemStackError
    v11134 = 0
end
begin
    v9 = __const("Kernel")
    v11136 = __foreign_send(v9, "test")
rescue StandardError, SystemStackError
    v11138 = 0
end
begin
    v10 = __const("Process")
    v11140 = __foreign_send(v10, "test")
rescue StandardError, SystemStackError
    v11142 = 0
end
begin
    v11 = __const("File")
    v11144 = __foreign_send(v11, "test")
rescue StandardError, SystemStackError
    v11146 = 0
end
begin
    v12 = __const("IO")
    v11148 = __foreign_send(v12, "test")
rescue StandardError, SystemStackError
    v11150 = 0
end
begin
    v13 = Object
    v11152 = __foreign_send(v13, "test")
rescue StandardError, SystemStackError
    v11154 = 0
end
begin
    v14 = __const("Object::File")
    v11156 = __foreign_send(v14, "test")
rescue StandardError, SystemStackError
    v11158 = 0
end
begin
    v11160 = __foreign_static("Kernel", "test")
rescue StandardError, SystemStackError
    v11162 = 0
end
begin
    v11164 = __foreign_static("Process", "test")
rescue StandardError, SystemStackError
    v11166 = 0
end
begin
    v11168 = __foreign_static("File", "test")
rescue StandardError, SystemStackError
    v11170 = 0
end
begin
    v11172 = __foreign_static("IO", "test")
rescue StandardError, SystemStackError
    v11174 = 0
end
begin
    v11176 = __foreign_static("Dir", "test")
rescue StandardError, SystemStackError
    v11178 = 0
end
begin
    v11180 = __foreign_static("Object", "test")
rescue StandardError, SystemStackError
    v11182 = 0
end
begin
    v11184 = __foreign_static("Object\\File", "test")
rescue StandardError, SystemStackError
    v11186 = 0
end
begin
    v11188 = __foreign("test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11190 = 0
end
begin
    v11192 = __foreign_send("rm", "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11194 = 0
end
begin
    v11196 = __foreign_send(nil, "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11198 = 0
end
begin
    v11200 = __foreign_send(1, "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11202 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11204 = __foreign_send(v7, "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11206 = 0
end
begin
    v8 = self
    v11208 = __foreign_send(self, "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11210 = 0
end
begin
    v9 = __const("Kernel")
    v11212 = __foreign_send(v9, "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11214 = 0
end
begin
    v10 = __const("Process")
    v11216 = __foreign_send(v10, "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11218 = 0
end
begin
    v11 = __const("File")
    v11220 = __foreign_send(v11, "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11222 = 0
end
begin
    v12 = __const("IO")
    v11224 = __foreign_send(v12, "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11226 = 0
end
begin
    v13 = Object
    v11228 = __foreign_send(v13, "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11230 = 0
end
begin
    v14 = __const("Object::File")
    v11232 = __foreign_send(v14, "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11234 = 0
end
begin
    v11236 = __foreign_static("Kernel", "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11238 = 0
end
begin
    v11240 = __foreign_static("Process", "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11242 = 0
end
begin
    v11244 = __foreign_static("File", "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11246 = 0
end
begin
    v11248 = __foreign_static("IO", "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11250 = 0
end
begin
    v11252 = __foreign_static("Dir", "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11254 = 0
end
begin
    v11256 = __foreign_static("Object", "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11258 = 0
end
begin
    v11260 = __foreign_static("Object\\File", "test", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11262 = 0
end
begin
    v11264 = __foreign("test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11266 = 0
end
begin
    v11268 = __foreign_send("rm", "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11270 = 0
end
begin
    v11272 = __foreign_send(nil, "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11274 = 0
end
begin
    v11276 = __foreign_send(1, "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11278 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11280 = __foreign_send(v7, "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11282 = 0
end
begin
    v8 = self
    v11284 = __foreign_send(self, "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11286 = 0
end
begin
    v9 = __const("Kernel")
    v11288 = __foreign_send(v9, "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11290 = 0
end
begin
    v10 = __const("Process")
    v11292 = __foreign_send(v10, "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11294 = 0
end
begin
    v11 = __const("File")
    v11296 = __foreign_send(v11, "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11298 = 0
end
begin
    v12 = __const("IO")
    v11300 = __foreign_send(v12, "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11302 = 0
end
begin
    v13 = Object
    v11304 = __foreign_send(v13, "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11306 = 0
end
begin
    v14 = __const("Object::File")
    v11308 = __foreign_send(v14, "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11310 = 0
end
begin
    v11312 = __foreign_static("Kernel", "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11314 = 0
end
begin
    v11316 = __foreign_static("Process", "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11318 = 0
end
begin
    v11320 = __foreign_static("File", "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11322 = 0
end
begin
    v11324 = __foreign_static("IO", "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11326 = 0
end
begin
    v11328 = __foreign_static("Dir", "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11330 = 0
end
begin
    v11332 = __foreign_static("Object", "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11334 = 0
end
begin
    v11336 = __foreign_static("Object\\File", "test", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11338 = 0
end
begin
    v11340 = __foreign("test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11342 = 0
end
begin
    v11344 = __foreign_send("rm", "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11346 = 0
end
begin
    v11348 = __foreign_send(nil, "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11350 = 0
end
begin
    v11352 = __foreign_send(1, "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11354 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11356 = __foreign_send(v7, "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11358 = 0
end
begin
    v8 = self
    v11360 = __foreign_send(self, "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11362 = 0
end
begin
    v9 = __const("Kernel")
    v11364 = __foreign_send(v9, "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11366 = 0
end
begin
    v10 = __const("Process")
    v11368 = __foreign_send(v10, "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11370 = 0
end
begin
    v11 = __const("File")
    v11372 = __foreign_send(v11, "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11374 = 0
end
begin
    v12 = __const("IO")
    v11376 = __foreign_send(v12, "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11378 = 0
end
begin
    v13 = Object
    v11380 = __foreign_send(v13, "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11382 = 0
end
begin
    v14 = __const("Object::File")
    v11384 = __foreign_send(v14, "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11386 = 0
end
begin
    v11388 = __foreign_static("Kernel", "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11390 = 0
end
begin
    v11392 = __foreign_static("Process", "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11394 = 0
end
begin
    v11396 = __foreign_static("File", "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11398 = 0
end
begin
    v11400 = __foreign_static("IO", "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11402 = 0
end
begin
    v11404 = __foreign_static("Dir", "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11406 = 0
end
begin
    v11408 = __foreign_static("Object", "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11410 = 0
end
begin
    v11412 = __foreign_static("Object\\File", "test", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11414 = 0
end
begin
    v11416 = __foreign("test", "TERM", 1)
rescue StandardError, SystemStackError
    v11418 = 0
end
begin
    v11420 = __foreign_send("rm", "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11422 = 0
end
begin
    v11424 = __foreign_send(nil, "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11426 = 0
end
begin
    v11428 = __foreign_send(1, "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11430 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11432 = __foreign_send(v7, "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11434 = 0
end
begin
    v8 = self
    v11436 = __foreign_send(self, "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11438 = 0
end
begin
    v9 = __const("Kernel")
    v11440 = __foreign_send(v9, "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11442 = 0
end
begin
    v10 = __const("Process")
    v11444 = __foreign_send(v10, "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11446 = 0
end
begin
    v11 = __const("File")
    v11448 = __foreign_send(v11, "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11450 = 0
end
begin
    v12 = __const("IO")
    v11452 = __foreign_send(v12, "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11454 = 0
end
begin
    v13 = Object
    v11456 = __foreign_send(v13, "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11458 = 0
end
begin
    v14 = __const("Object::File")
    v11460 = __foreign_send(v14, "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11462 = 0
end
begin
    v11464 = __foreign_static("Kernel", "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11466 = 0
end
begin
    v11468 = __foreign_static("Process", "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11470 = 0
end
begin
    v11472 = __foreign_static("File", "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11474 = 0
end
begin
    v11476 = __foreign_static("IO", "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11478 = 0
end
begin
    v11480 = __foreign_static("Dir", "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11482 = 0
end
begin
    v11484 = __foreign_static("Object", "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11486 = 0
end
begin
    v11488 = __foreign_static("Object\\File", "test", "TERM", 1)
rescue StandardError, SystemStackError
    v11490 = 0
end
begin
    v11492 = __foreign("throw")
rescue StandardError, SystemStackError
    v11494 = 0
end
begin
    v11496 = __foreign_send("rm", "throw")
rescue StandardError, SystemStackError
    v11498 = 0
end
begin
    v11500 = __foreign_send(nil, "throw")
rescue StandardError, SystemStackError
    v11502 = 0
end
begin
    v11504 = __foreign_send(1, "throw")
rescue StandardError, SystemStackError
    v11506 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11508 = __foreign_send(v7, "throw")
rescue StandardError, SystemStackError
    v11510 = 0
end
begin
    v8 = self
    v11512 = __foreign_send(self, "throw")
rescue StandardError, SystemStackError
    v11514 = 0
end
begin
    v9 = __const("Kernel")
    v11516 = __foreign_send(v9, "throw")
rescue StandardError, SystemStackError
    v11518 = 0
end
begin
    v10 = __const("Process")
    v11520 = __foreign_send(v10, "throw")
rescue StandardError, SystemStackError
    v11522 = 0
end
begin
    v11 = __const("File")
    v11524 = __foreign_send(v11, "throw")
rescue StandardError, SystemStackError
    v11526 = 0
end
begin
    v12 = __const("IO")
    v11528 = __foreign_send(v12, "throw")
rescue StandardError, SystemStackError
    v11530 = 0
end
begin
    v13 = Object
    v11532 = __foreign_send(v13, "throw")
rescue StandardError, SystemStackError
    v11534 = 0
end
begin
    v14 = __const("Object::File")
    v11536 = __foreign_send(v14, "throw")
rescue StandardError, SystemStackError
    v11538 = 0
end
begin
    v11540 = __foreign_static("Kernel", "throw")
rescue StandardError, SystemStackError
    v11542 = 0
end
begin
    v11544 = __foreign_static("Process", "throw")
rescue StandardError, SystemStackError
    v11546 = 0
end
begin
    v11548 = __foreign_static("File", "throw")
rescue StandardError, SystemStackError
    v11550 = 0
end
begin
    v11552 = __foreign_static("IO", "throw")
rescue StandardError, SystemStackError
    v11554 = 0
end
begin
    v11556 = __foreign_static("Dir", "throw")
rescue StandardError, SystemStackError
    v11558 = 0
end
begin
    v11560 = __foreign_static("Object", "throw")
rescue StandardError, SystemStackError
    v11562 = 0
end
begin
    v11564 = __foreign_static("Object\\File", "throw")
rescue StandardError, SystemStackError
    v11566 = 0
end
begin
    v11568 = __foreign("throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11570 = 0
end
begin
    v11572 = __foreign_send("rm", "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11574 = 0
end
begin
    v11576 = __foreign_send(nil, "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11578 = 0
end
begin
    v11580 = __foreign_send(1, "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11582 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11584 = __foreign_send(v7, "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11586 = 0
end
begin
    v8 = self
    v11588 = __foreign_send(self, "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11590 = 0
end
begin
    v9 = __const("Kernel")
    v11592 = __foreign_send(v9, "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11594 = 0
end
begin
    v10 = __const("Process")
    v11596 = __foreign_send(v10, "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11598 = 0
end
begin
    v11 = __const("File")
    v11600 = __foreign_send(v11, "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11602 = 0
end
begin
    v12 = __const("IO")
    v11604 = __foreign_send(v12, "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11606 = 0
end
begin
    v13 = Object
    v11608 = __foreign_send(v13, "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11610 = 0
end
begin
    v14 = __const("Object::File")
    v11612 = __foreign_send(v14, "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11614 = 0
end
begin
    v11616 = __foreign_static("Kernel", "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11618 = 0
end
begin
    v11620 = __foreign_static("Process", "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11622 = 0
end
begin
    v11624 = __foreign_static("File", "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11626 = 0
end
begin
    v11628 = __foreign_static("IO", "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11630 = 0
end
begin
    v11632 = __foreign_static("Dir", "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11634 = 0
end
begin
    v11636 = __foreign_static("Object", "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11638 = 0
end
begin
    v11640 = __foreign_static("Object\\File", "throw", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11642 = 0
end
begin
    v11644 = __foreign("throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11646 = 0
end
begin
    v11648 = __foreign_send("rm", "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11650 = 0
end
begin
    v11652 = __foreign_send(nil, "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11654 = 0
end
begin
    v11656 = __foreign_send(1, "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11658 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11660 = __foreign_send(v7, "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11662 = 0
end
begin
    v8 = self
    v11664 = __foreign_send(self, "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11666 = 0
end
begin
    v9 = __const("Kernel")
    v11668 = __foreign_send(v9, "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11670 = 0
end
begin
    v10 = __const("Process")
    v11672 = __foreign_send(v10, "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11674 = 0
end
begin
    v11 = __const("File")
    v11676 = __foreign_send(v11, "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11678 = 0
end
begin
    v12 = __const("IO")
    v11680 = __foreign_send(v12, "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11682 = 0
end
begin
    v13 = Object
    v11684 = __foreign_send(v13, "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11686 = 0
end
begin
    v14 = __const("Object::File")
    v11688 = __foreign_send(v14, "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11690 = 0
end
begin
    v11692 = __foreign_static("Kernel", "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11694 = 0
end
begin
    v11696 = __foreign_static("Process", "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11698 = 0
end
begin
    v11700 = __foreign_static("File", "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11702 = 0
end
begin
    v11704 = __foreign_static("IO", "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11706 = 0
end
begin
    v11708 = __foreign_static("Dir", "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11710 = 0
end
begin
    v11712 = __foreign_static("Object", "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11714 = 0
end
begin
    v11716 = __foreign_static("Object\\File", "throw", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11718 = 0
end
begin
    v11720 = __foreign("throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11722 = 0
end
begin
    v11724 = __foreign_send("rm", "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11726 = 0
end
begin
    v11728 = __foreign_send(nil, "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11730 = 0
end
begin
    v11732 = __foreign_send(1, "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11734 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11736 = __foreign_send(v7, "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11738 = 0
end
begin
    v8 = self
    v11740 = __foreign_send(self, "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11742 = 0
end
begin
    v9 = __const("Kernel")
    v11744 = __foreign_send(v9, "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11746 = 0
end
begin
    v10 = __const("Process")
    v11748 = __foreign_send(v10, "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11750 = 0
end
begin
    v11 = __const("File")
    v11752 = __foreign_send(v11, "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11754 = 0
end
begin
    v12 = __const("IO")
    v11756 = __foreign_send(v12, "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11758 = 0
end
begin
    v13 = Object
    v11760 = __foreign_send(v13, "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11762 = 0
end
begin
    v14 = __const("Object::File")
    v11764 = __foreign_send(v14, "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11766 = 0
end
begin
    v11768 = __foreign_static("Kernel", "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11770 = 0
end
begin
    v11772 = __foreign_static("Process", "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11774 = 0
end
begin
    v11776 = __foreign_static("File", "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11778 = 0
end
begin
    v11780 = __foreign_static("IO", "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11782 = 0
end
begin
    v11784 = __foreign_static("Dir", "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11786 = 0
end
begin
    v11788 = __foreign_static("Object", "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11790 = 0
end
begin
    v11792 = __foreign_static("Object\\File", "throw", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11794 = 0
end
begin
    v11796 = __foreign("throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11798 = 0
end
begin
    v11800 = __foreign_send("rm", "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11802 = 0
end
begin
    v11804 = __foreign_send(nil, "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11806 = 0
end
begin
    v11808 = __foreign_send(1, "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11810 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11812 = __foreign_send(v7, "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11814 = 0
end
begin
    v8 = self
    v11816 = __foreign_send(self, "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11818 = 0
end
begin
    v9 = __const("Kernel")
    v11820 = __foreign_send(v9, "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11822 = 0
end
begin
    v10 = __const("Process")
    v11824 = __foreign_send(v10, "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11826 = 0
end
begin
    v11 = __const("File")
    v11828 = __foreign_send(v11, "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11830 = 0
end
begin
    v12 = __const("IO")
    v11832 = __foreign_send(v12, "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11834 = 0
end
begin
    v13 = Object
    v11836 = __foreign_send(v13, "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11838 = 0
end
begin
    v14 = __const("Object::File")
    v11840 = __foreign_send(v14, "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11842 = 0
end
begin
    v11844 = __foreign_static("Kernel", "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11846 = 0
end
begin
    v11848 = __foreign_static("Process", "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11850 = 0
end
begin
    v11852 = __foreign_static("File", "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11854 = 0
end
begin
    v11856 = __foreign_static("IO", "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11858 = 0
end
begin
    v11860 = __foreign_static("Dir", "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11862 = 0
end
begin
    v11864 = __foreign_static("Object", "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11866 = 0
end
begin
    v11868 = __foreign_static("Object\\File", "throw", "TERM", 1)
rescue StandardError, SystemStackError
    v11870 = 0
end
begin
    v11872 = __foreign("trap")
rescue StandardError, SystemStackError
    v11874 = 0
end
begin
    v11876 = __foreign_send("rm", "trap")
rescue StandardError, SystemStackError
    v11878 = 0
end
begin
    v11880 = __foreign_send(nil, "trap")
rescue StandardError, SystemStackError
    v11882 = 0
end
begin
    v11884 = __foreign_send(1, "trap")
rescue StandardError, SystemStackError
    v11886 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11888 = __foreign_send(v7, "trap")
rescue StandardError, SystemStackError
    v11890 = 0
end
begin
    v8 = self
    v11892 = __foreign_send(self, "trap")
rescue StandardError, SystemStackError
    v11894 = 0
end
begin
    v9 = __const("Kernel")
    v11896 = __foreign_send(v9, "trap")
rescue StandardError, SystemStackError
    v11898 = 0
end
begin
    v10 = __const("Process")
    v11900 = __foreign_send(v10, "trap")
rescue StandardError, SystemStackError
    v11902 = 0
end
begin
    v11 = __const("File")
    v11904 = __foreign_send(v11, "trap")
rescue StandardError, SystemStackError
    v11906 = 0
end
begin
    v12 = __const("IO")
    v11908 = __foreign_send(v12, "trap")
rescue StandardError, SystemStackError
    v11910 = 0
end
begin
    v13 = Object
    v11912 = __foreign_send(v13, "trap")
rescue StandardError, SystemStackError
    v11914 = 0
end
begin
    v14 = __const("Object::File")
    v11916 = __foreign_send(v14, "trap")
rescue StandardError, SystemStackError
    v11918 = 0
end
begin
    v11920 = __foreign_static("Kernel", "trap")
rescue StandardError, SystemStackError
    v11922 = 0
end
begin
    v11924 = __foreign_static("Process", "trap")
rescue StandardError, SystemStackError
    v11926 = 0
end
begin
    v11928 = __foreign_static("File", "trap")
rescue StandardError, SystemStackError
    v11930 = 0
end
begin
    v11932 = __foreign_static("IO", "trap")
rescue StandardError, SystemStackError
    v11934 = 0
end
begin
    v11936 = __foreign_static("Dir", "trap")
rescue StandardError, SystemStackError
    v11938 = 0
end
begin
    v11940 = __foreign_static("Object", "trap")
rescue StandardError, SystemStackError
    v11942 = 0
end
begin
    v11944 = __foreign_static("Object\\File", "trap")
rescue StandardError, SystemStackError
    v11946 = 0
end
begin
    v11948 = __foreign("trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11950 = 0
end
begin
    v11952 = __foreign_send("rm", "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11954 = 0
end
begin
    v11956 = __foreign_send(nil, "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11958 = 0
end
begin
    v11960 = __foreign_send(1, "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11962 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v11964 = __foreign_send(v7, "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11966 = 0
end
begin
    v8 = self
    v11968 = __foreign_send(self, "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11970 = 0
end
begin
    v9 = __const("Kernel")
    v11972 = __foreign_send(v9, "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11974 = 0
end
begin
    v10 = __const("Process")
    v11976 = __foreign_send(v10, "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11978 = 0
end
begin
    v11 = __const("File")
    v11980 = __foreign_send(v11, "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11982 = 0
end
begin
    v12 = __const("IO")
    v11984 = __foreign_send(v12, "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11986 = 0
end
begin
    v13 = Object
    v11988 = __foreign_send(v13, "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11990 = 0
end
begin
    v14 = __const("Object::File")
    v11992 = __foreign_send(v14, "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11994 = 0
end
begin
    v11996 = __foreign_static("Kernel", "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v11998 = 0
end
begin
    v12000 = __foreign_static("Process", "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12002 = 0
end
begin
    v12004 = __foreign_static("File", "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12006 = 0
end
begin
    v12008 = __foreign_static("IO", "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12010 = 0
end
begin
    v12012 = __foreign_static("Dir", "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12014 = 0
end
begin
    v12016 = __foreign_static("Object", "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12018 = 0
end
begin
    v12020 = __foreign_static("Object\\File", "trap", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12022 = 0
end
begin
    v12024 = __foreign("trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12026 = 0
end
begin
    v12028 = __foreign_send("rm", "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12030 = 0
end
begin
    v12032 = __foreign_send(nil, "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12034 = 0
end
begin
    v12036 = __foreign_send(1, "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12038 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12040 = __foreign_send(v7, "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12042 = 0
end
begin
    v8 = self
    v12044 = __foreign_send(self, "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12046 = 0
end
begin
    v9 = __const("Kernel")
    v12048 = __foreign_send(v9, "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12050 = 0
end
begin
    v10 = __const("Process")
    v12052 = __foreign_send(v10, "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12054 = 0
end
begin
    v11 = __const("File")
    v12056 = __foreign_send(v11, "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12058 = 0
end
begin
    v12 = __const("IO")
    v12060 = __foreign_send(v12, "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12062 = 0
end
begin
    v13 = Object
    v12064 = __foreign_send(v13, "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12066 = 0
end
begin
    v14 = __const("Object::File")
    v12068 = __foreign_send(v14, "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12070 = 0
end
begin
    v12072 = __foreign_static("Kernel", "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12074 = 0
end
begin
    v12076 = __foreign_static("Process", "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12078 = 0
end
begin
    v12080 = __foreign_static("File", "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12082 = 0
end
begin
    v12084 = __foreign_static("IO", "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12086 = 0
end
begin
    v12088 = __foreign_static("Dir", "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12090 = 0
end
begin
    v12092 = __foreign_static("Object", "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12094 = 0
end
begin
    v12096 = __foreign_static("Object\\File", "trap", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12098 = 0
end
begin
    v12100 = __foreign("trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12102 = 0
end
begin
    v12104 = __foreign_send("rm", "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12106 = 0
end
begin
    v12108 = __foreign_send(nil, "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12110 = 0
end
begin
    v12112 = __foreign_send(1, "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12114 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12116 = __foreign_send(v7, "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12118 = 0
end
begin
    v8 = self
    v12120 = __foreign_send(self, "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12122 = 0
end
begin
    v9 = __const("Kernel")
    v12124 = __foreign_send(v9, "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12126 = 0
end
begin
    v10 = __const("Process")
    v12128 = __foreign_send(v10, "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12130 = 0
end
begin
    v11 = __const("File")
    v12132 = __foreign_send(v11, "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12134 = 0
end
begin
    v12 = __const("IO")
    v12136 = __foreign_send(v12, "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12138 = 0
end
begin
    v13 = Object
    v12140 = __foreign_send(v13, "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12142 = 0
end
begin
    v14 = __const("Object::File")
    v12144 = __foreign_send(v14, "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12146 = 0
end
begin
    v12148 = __foreign_static("Kernel", "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12150 = 0
end
begin
    v12152 = __foreign_static("Process", "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12154 = 0
end
begin
    v12156 = __foreign_static("File", "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12158 = 0
end
begin
    v12160 = __foreign_static("IO", "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12162 = 0
end
begin
    v12164 = __foreign_static("Dir", "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12166 = 0
end
begin
    v12168 = __foreign_static("Object", "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12170 = 0
end
begin
    v12172 = __foreign_static("Object\\File", "trap", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12174 = 0
end
begin
    v12176 = __foreign("trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12178 = 0
end
begin
    v12180 = __foreign_send("rm", "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12182 = 0
end
begin
    v12184 = __foreign_send(nil, "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12186 = 0
end
begin
    v12188 = __foreign_send(1, "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12190 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12192 = __foreign_send(v7, "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12194 = 0
end
begin
    v8 = self
    v12196 = __foreign_send(self, "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12198 = 0
end
begin
    v9 = __const("Kernel")
    v12200 = __foreign_send(v9, "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12202 = 0
end
begin
    v10 = __const("Process")
    v12204 = __foreign_send(v10, "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12206 = 0
end
begin
    v11 = __const("File")
    v12208 = __foreign_send(v11, "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12210 = 0
end
begin
    v12 = __const("IO")
    v12212 = __foreign_send(v12, "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12214 = 0
end
begin
    v13 = Object
    v12216 = __foreign_send(v13, "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12218 = 0
end
begin
    v14 = __const("Object::File")
    v12220 = __foreign_send(v14, "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12222 = 0
end
begin
    v12224 = __foreign_static("Kernel", "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12226 = 0
end
begin
    v12228 = __foreign_static("Process", "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12230 = 0
end
begin
    v12232 = __foreign_static("File", "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12234 = 0
end
begin
    v12236 = __foreign_static("IO", "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12238 = 0
end
begin
    v12240 = __foreign_static("Dir", "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12242 = 0
end
begin
    v12244 = __foreign_static("Object", "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12246 = 0
end
begin
    v12248 = __foreign_static("Object\\File", "trap", "TERM", 1)
rescue StandardError, SystemStackError
    v12250 = 0
end
begin
    v12252 = __foreign("unlink")
rescue StandardError, SystemStackError
    v12254 = 0
end
begin
    v12256 = __foreign_send("rm", "unlink")
rescue StandardError, SystemStackError
    v12258 = 0
end
begin
    v12260 = __foreign_send(nil, "unlink")
rescue StandardError, SystemStackError
    v12262 = 0
end
begin
    v12264 = __foreign_send(1, "unlink")
rescue StandardError, SystemStackError
    v12266 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12268 = __foreign_send(v7, "unlink")
rescue StandardError, SystemStackError
    v12270 = 0
end
begin
    v8 = self
    v12272 = __foreign_send(self, "unlink")
rescue StandardError, SystemStackError
    v12274 = 0
end
begin
    v9 = __const("Kernel")
    v12276 = __foreign_send(v9, "unlink")
rescue StandardError, SystemStackError
    v12278 = 0
end
begin
    v10 = __const("Process")
    v12280 = __foreign_send(v10, "unlink")
rescue StandardError, SystemStackError
    v12282 = 0
end
begin
    v11 = __const("File")
    v12284 = __foreign_send(v11, "unlink")
rescue StandardError, SystemStackError
    v12286 = 0
end
begin
    v12 = __const("IO")
    v12288 = __foreign_send(v12, "unlink")
rescue StandardError, SystemStackError
    v12290 = 0
end
begin
    v13 = Object
    v12292 = __foreign_send(v13, "unlink")
rescue StandardError, SystemStackError
    v12294 = 0
end
begin
    v14 = __const("Object::File")
    v12296 = __foreign_send(v14, "unlink")
rescue StandardError, SystemStackError
    v12298 = 0
end
begin
    v12300 = __foreign_static("Kernel", "unlink")
rescue StandardError, SystemStackError
    v12302 = 0
end
begin
    v12304 = __foreign_static("Process", "unlink")
rescue StandardError, SystemStackError
    v12306 = 0
end
begin
    v12308 = __foreign_static("File", "unlink")
rescue StandardError, SystemStackError
    v12310 = 0
end
begin
    v12312 = __foreign_static("IO", "unlink")
rescue StandardError, SystemStackError
    v12314 = 0
end
begin
    v12316 = __foreign_static("Dir", "unlink")
rescue StandardError, SystemStackError
    v12318 = 0
end
begin
    v12320 = __foreign_static("Object", "unlink")
rescue StandardError, SystemStackError
    v12322 = 0
end
begin
    v12324 = __foreign_static("Object\\File", "unlink")
rescue StandardError, SystemStackError
    v12326 = 0
end
begin
    v12328 = __foreign("unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12330 = 0
end
begin
    v12332 = __foreign_send("rm", "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12334 = 0
end
begin
    v12336 = __foreign_send(nil, "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12338 = 0
end
begin
    v12340 = __foreign_send(1, "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12342 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12344 = __foreign_send(v7, "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12346 = 0
end
begin
    v8 = self
    v12348 = __foreign_send(self, "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12350 = 0
end
begin
    v9 = __const("Kernel")
    v12352 = __foreign_send(v9, "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12354 = 0
end
begin
    v10 = __const("Process")
    v12356 = __foreign_send(v10, "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12358 = 0
end
begin
    v11 = __const("File")
    v12360 = __foreign_send(v11, "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12362 = 0
end
begin
    v12 = __const("IO")
    v12364 = __foreign_send(v12, "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12366 = 0
end
begin
    v13 = Object
    v12368 = __foreign_send(v13, "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12370 = 0
end
begin
    v14 = __const("Object::File")
    v12372 = __foreign_send(v14, "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12374 = 0
end
begin
    v12376 = __foreign_static("Kernel", "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12378 = 0
end
begin
    v12380 = __foreign_static("Process", "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12382 = 0
end
begin
    v12384 = __foreign_static("File", "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12386 = 0
end
begin
    v12388 = __foreign_static("IO", "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12390 = 0
end
begin
    v12392 = __foreign_static("Dir", "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12394 = 0
end
begin
    v12396 = __foreign_static("Object", "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12398 = 0
end
begin
    v12400 = __foreign_static("Object\\File", "unlink", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12402 = 0
end
begin
    v12404 = __foreign("unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12406 = 0
end
begin
    v12408 = __foreign_send("rm", "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12410 = 0
end
begin
    v12412 = __foreign_send(nil, "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12414 = 0
end
begin
    v12416 = __foreign_send(1, "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12418 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12420 = __foreign_send(v7, "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12422 = 0
end
begin
    v8 = self
    v12424 = __foreign_send(self, "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12426 = 0
end
begin
    v9 = __const("Kernel")
    v12428 = __foreign_send(v9, "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12430 = 0
end
begin
    v10 = __const("Process")
    v12432 = __foreign_send(v10, "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12434 = 0
end
begin
    v11 = __const("File")
    v12436 = __foreign_send(v11, "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12438 = 0
end
begin
    v12 = __const("IO")
    v12440 = __foreign_send(v12, "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12442 = 0
end
begin
    v13 = Object
    v12444 = __foreign_send(v13, "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12446 = 0
end
begin
    v14 = __const("Object::File")
    v12448 = __foreign_send(v14, "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12450 = 0
end
begin
    v12452 = __foreign_static("Kernel", "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12454 = 0
end
begin
    v12456 = __foreign_static("Process", "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12458 = 0
end
begin
    v12460 = __foreign_static("File", "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12462 = 0
end
begin
    v12464 = __foreign_static("IO", "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12466 = 0
end
begin
    v12468 = __foreign_static("Dir", "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12470 = 0
end
begin
    v12472 = __foreign_static("Object", "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12474 = 0
end
begin
    v12476 = __foreign_static("Object\\File", "unlink", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12478 = 0
end
begin
    v12480 = __foreign("unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12482 = 0
end
begin
    v12484 = __foreign_send("rm", "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12486 = 0
end
begin
    v12488 = __foreign_send(nil, "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12490 = 0
end
begin
    v12492 = __foreign_send(1, "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12494 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12496 = __foreign_send(v7, "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12498 = 0
end
begin
    v8 = self
    v12500 = __foreign_send(self, "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12502 = 0
end
begin
    v9 = __const("Kernel")
    v12504 = __foreign_send(v9, "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12506 = 0
end
begin
    v10 = __const("Process")
    v12508 = __foreign_send(v10, "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12510 = 0
end
begin
    v11 = __const("File")
    v12512 = __foreign_send(v11, "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12514 = 0
end
begin
    v12 = __const("IO")
    v12516 = __foreign_send(v12, "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12518 = 0
end
begin
    v13 = Object
    v12520 = __foreign_send(v13, "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12522 = 0
end
begin
    v14 = __const("Object::File")
    v12524 = __foreign_send(v14, "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12526 = 0
end
begin
    v12528 = __foreign_static("Kernel", "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12530 = 0
end
begin
    v12532 = __foreign_static("Process", "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12534 = 0
end
begin
    v12536 = __foreign_static("File", "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12538 = 0
end
begin
    v12540 = __foreign_static("IO", "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12542 = 0
end
begin
    v12544 = __foreign_static("Dir", "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12546 = 0
end
begin
    v12548 = __foreign_static("Object", "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12550 = 0
end
begin
    v12552 = __foreign_static("Object\\File", "unlink", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12554 = 0
end
begin
    v12556 = __foreign("unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12558 = 0
end
begin
    v12560 = __foreign_send("rm", "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12562 = 0
end
begin
    v12564 = __foreign_send(nil, "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12566 = 0
end
begin
    v12568 = __foreign_send(1, "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12570 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12572 = __foreign_send(v7, "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12574 = 0
end
begin
    v8 = self
    v12576 = __foreign_send(self, "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12578 = 0
end
begin
    v9 = __const("Kernel")
    v12580 = __foreign_send(v9, "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12582 = 0
end
begin
    v10 = __const("Process")
    v12584 = __foreign_send(v10, "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12586 = 0
end
begin
    v11 = __const("File")
    v12588 = __foreign_send(v11, "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12590 = 0
end
begin
    v12 = __const("IO")
    v12592 = __foreign_send(v12, "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12594 = 0
end
begin
    v13 = Object
    v12596 = __foreign_send(v13, "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12598 = 0
end
begin
    v14 = __const("Object::File")
    v12600 = __foreign_send(v14, "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12602 = 0
end
begin
    v12604 = __foreign_static("Kernel", "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12606 = 0
end
begin
    v12608 = __foreign_static("Process", "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12610 = 0
end
begin
    v12612 = __foreign_static("File", "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12614 = 0
end
begin
    v12616 = __foreign_static("IO", "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12618 = 0
end
begin
    v12620 = __foreign_static("Dir", "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12622 = 0
end
begin
    v12624 = __foreign_static("Object", "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12626 = 0
end
begin
    v12628 = __foreign_static("Object\\File", "unlink", "TERM", 1)
rescue StandardError, SystemStackError
    v12630 = 0
end
begin
    v12632 = __foreign("delete")
rescue StandardError, SystemStackError
    v12634 = 0
end
begin
    v12636 = __foreign_send("rm", "delete")
rescue StandardError, SystemStackError
    v12638 = 0
end
begin
    v12640 = __foreign_send(nil, "delete")
rescue StandardError, SystemStackError
    v12642 = 0
end
begin
    v12644 = __foreign_send(1, "delete")
rescue StandardError, SystemStackError
    v12646 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12648 = __foreign_send(v7, "delete")
rescue StandardError, SystemStackError
    v12650 = 0
end
begin
    v8 = self
    v12652 = __foreign_send(self, "delete")
rescue StandardError, SystemStackError
    v12654 = 0
end
begin
    v9 = __const("Kernel")
    v12656 = __foreign_send(v9, "delete")
rescue StandardError, SystemStackError
    v12658 = 0
end
begin
    v10 = __const("Process")
    v12660 = __foreign_send(v10, "delete")
rescue StandardError, SystemStackError
    v12662 = 0
end
begin
    v11 = __const("File")
    v12664 = __foreign_send(v11, "delete")
rescue StandardError, SystemStackError
    v12666 = 0
end
begin
    v12 = __const("IO")
    v12668 = __foreign_send(v12, "delete")
rescue StandardError, SystemStackError
    v12670 = 0
end
begin
    v13 = Object
    v12672 = __foreign_send(v13, "delete")
rescue StandardError, SystemStackError
    v12674 = 0
end
begin
    v14 = __const("Object::File")
    v12676 = __foreign_send(v14, "delete")
rescue StandardError, SystemStackError
    v12678 = 0
end
begin
    v12680 = __foreign_static("Kernel", "delete")
rescue StandardError, SystemStackError
    v12682 = 0
end
begin
    v12684 = __foreign_static("Process", "delete")
rescue StandardError, SystemStackError
    v12686 = 0
end
begin
    v12688 = __foreign_static("File", "delete")
rescue StandardError, SystemStackError
    v12690 = 0
end
begin
    v12692 = __foreign_static("IO", "delete")
rescue StandardError, SystemStackError
    v12694 = 0
end
begin
    v12696 = __foreign_static("Dir", "delete")
rescue StandardError, SystemStackError
    v12698 = 0
end
begin
    v12700 = __foreign_static("Object", "delete")
rescue StandardError, SystemStackError
    v12702 = 0
end
begin
    v12704 = __foreign_static("Object\\File", "delete")
rescue StandardError, SystemStackError
    v12706 = 0
end
begin
    v12708 = __foreign("delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12710 = 0
end
begin
    v12712 = __foreign_send("rm", "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12714 = 0
end
begin
    v12716 = __foreign_send(nil, "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12718 = 0
end
begin
    v12720 = __foreign_send(1, "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12722 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12724 = __foreign_send(v7, "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12726 = 0
end
begin
    v8 = self
    v12728 = __foreign_send(self, "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12730 = 0
end
begin
    v9 = __const("Kernel")
    v12732 = __foreign_send(v9, "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12734 = 0
end
begin
    v10 = __const("Process")
    v12736 = __foreign_send(v10, "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12738 = 0
end
begin
    v11 = __const("File")
    v12740 = __foreign_send(v11, "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12742 = 0
end
begin
    v12 = __const("IO")
    v12744 = __foreign_send(v12, "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12746 = 0
end
begin
    v13 = Object
    v12748 = __foreign_send(v13, "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12750 = 0
end
begin
    v14 = __const("Object::File")
    v12752 = __foreign_send(v14, "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12754 = 0
end
begin
    v12756 = __foreign_static("Kernel", "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12758 = 0
end
begin
    v12760 = __foreign_static("Process", "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12762 = 0
end
begin
    v12764 = __foreign_static("File", "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12766 = 0
end
begin
    v12768 = __foreign_static("IO", "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12770 = 0
end
begin
    v12772 = __foreign_static("Dir", "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12774 = 0
end
begin
    v12776 = __foreign_static("Object", "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12778 = 0
end
begin
    v12780 = __foreign_static("Object\\File", "delete", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12782 = 0
end
begin
    v12784 = __foreign("delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12786 = 0
end
begin
    v12788 = __foreign_send("rm", "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12790 = 0
end
begin
    v12792 = __foreign_send(nil, "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12794 = 0
end
begin
    v12796 = __foreign_send(1, "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12798 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12800 = __foreign_send(v7, "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12802 = 0
end
begin
    v8 = self
    v12804 = __foreign_send(self, "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12806 = 0
end
begin
    v9 = __const("Kernel")
    v12808 = __foreign_send(v9, "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12810 = 0
end
begin
    v10 = __const("Process")
    v12812 = __foreign_send(v10, "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12814 = 0
end
begin
    v11 = __const("File")
    v12816 = __foreign_send(v11, "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12818 = 0
end
begin
    v12 = __const("IO")
    v12820 = __foreign_send(v12, "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12822 = 0
end
begin
    v13 = Object
    v12824 = __foreign_send(v13, "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12826 = 0
end
begin
    v14 = __const("Object::File")
    v12828 = __foreign_send(v14, "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12830 = 0
end
begin
    v12832 = __foreign_static("Kernel", "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12834 = 0
end
begin
    v12836 = __foreign_static("Process", "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12838 = 0
end
begin
    v12840 = __foreign_static("File", "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12842 = 0
end
begin
    v12844 = __foreign_static("IO", "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12846 = 0
end
begin
    v12848 = __foreign_static("Dir", "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12850 = 0
end
begin
    v12852 = __foreign_static("Object", "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12854 = 0
end
begin
    v12856 = __foreign_static("Object\\File", "delete", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12858 = 0
end
begin
    v12860 = __foreign("delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12862 = 0
end
begin
    v12864 = __foreign_send("rm", "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12866 = 0
end
begin
    v12868 = __foreign_send(nil, "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12870 = 0
end
begin
    v12872 = __foreign_send(1, "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12874 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12876 = __foreign_send(v7, "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12878 = 0
end
begin
    v8 = self
    v12880 = __foreign_send(self, "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12882 = 0
end
begin
    v9 = __const("Kernel")
    v12884 = __foreign_send(v9, "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12886 = 0
end
begin
    v10 = __const("Process")
    v12888 = __foreign_send(v10, "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12890 = 0
end
begin
    v11 = __const("File")
    v12892 = __foreign_send(v11, "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12894 = 0
end
begin
    v12 = __const("IO")
    v12896 = __foreign_send(v12, "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12898 = 0
end
begin
    v13 = Object
    v12900 = __foreign_send(v13, "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12902 = 0
end
begin
    v14 = __const("Object::File")
    v12904 = __foreign_send(v14, "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12906 = 0
end
begin
    v12908 = __foreign_static("Kernel", "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12910 = 0
end
begin
    v12912 = __foreign_static("Process", "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12914 = 0
end
begin
    v12916 = __foreign_static("File", "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12918 = 0
end
begin
    v12920 = __foreign_static("IO", "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12922 = 0
end
begin
    v12924 = __foreign_static("Dir", "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12926 = 0
end
begin
    v12928 = __foreign_static("Object", "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12930 = 0
end
begin
    v12932 = __foreign_static("Object\\File", "delete", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v12934 = 0
end
begin
    v12936 = __foreign("delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12938 = 0
end
begin
    v12940 = __foreign_send("rm", "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12942 = 0
end
begin
    v12944 = __foreign_send(nil, "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12946 = 0
end
begin
    v12948 = __foreign_send(1, "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12950 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v12952 = __foreign_send(v7, "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12954 = 0
end
begin
    v8 = self
    v12956 = __foreign_send(self, "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12958 = 0
end
begin
    v9 = __const("Kernel")
    v12960 = __foreign_send(v9, "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12962 = 0
end
begin
    v10 = __const("Process")
    v12964 = __foreign_send(v10, "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12966 = 0
end
begin
    v11 = __const("File")
    v12968 = __foreign_send(v11, "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12970 = 0
end
begin
    v12 = __const("IO")
    v12972 = __foreign_send(v12, "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12974 = 0
end
begin
    v13 = Object
    v12976 = __foreign_send(v13, "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12978 = 0
end
begin
    v14 = __const("Object::File")
    v12980 = __foreign_send(v14, "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12982 = 0
end
begin
    v12984 = __foreign_static("Kernel", "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12986 = 0
end
begin
    v12988 = __foreign_static("Process", "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12990 = 0
end
begin
    v12992 = __foreign_static("File", "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12994 = 0
end
begin
    v12996 = __foreign_static("IO", "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v12998 = 0
end
begin
    v13000 = __foreign_static("Dir", "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v13002 = 0
end
begin
    v13004 = __foreign_static("Object", "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v13006 = 0
end
begin
    v13008 = __foreign_static("Object\\File", "delete", "TERM", 1)
rescue StandardError, SystemStackError
    v13010 = 0
end
begin
    v13012 = __foreign("write")
rescue StandardError, SystemStackError
    v13014 = 0
end
begin
    v13016 = __foreign_send("rm", "write")
rescue StandardError, SystemStackError
    v13018 = 0
end
begin
    v13020 = __foreign_send(nil, "write")
rescue StandardError, SystemStackError
    v13022 = 0
end
begin
    v13024 = __foreign_send(1, "write")
rescue StandardError, SystemStackError
    v13026 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13028 = __foreign_send(v7, "write")
rescue StandardError, SystemStackError
    v13030 = 0
end
begin
    v8 = self
    v13032 = __foreign_send(self, "write")
rescue StandardError, SystemStackError
    v13034 = 0
end
begin
    v9 = __const("Kernel")
    v13036 = __foreign_send(v9, "write")
rescue StandardError, SystemStackError
    v13038 = 0
end
begin
    v10 = __const("Process")
    v13040 = __foreign_send(v10, "write")
rescue StandardError, SystemStackError
    v13042 = 0
end
begin
    v11 = __const("File")
    v13044 = __foreign_send(v11, "write")
rescue StandardError, SystemStackError
    v13046 = 0
end
begin
    v12 = __const("IO")
    v13048 = __foreign_send(v12, "write")
rescue StandardError, SystemStackError
    v13050 = 0
end
begin
    v13 = Object
    v13052 = __foreign_send(v13, "write")
rescue StandardError, SystemStackError
    v13054 = 0
end
begin
    v14 = __const("Object::File")
    v13056 = __foreign_send(v14, "write")
rescue StandardError, SystemStackError
    v13058 = 0
end
begin
    v13060 = __foreign_static("Kernel", "write")
rescue StandardError, SystemStackError
    v13062 = 0
end
begin
    v13064 = __foreign_static("Process", "write")
rescue StandardError, SystemStackError
    v13066 = 0
end
begin
    v13068 = __foreign_static("File", "write")
rescue StandardError, SystemStackError
    v13070 = 0
end
begin
    v13072 = __foreign_static("IO", "write")
rescue StandardError, SystemStackError
    v13074 = 0
end
begin
    v13076 = __foreign_static("Dir", "write")
rescue StandardError, SystemStackError
    v13078 = 0
end
begin
    v13080 = __foreign_static("Object", "write")
rescue StandardError, SystemStackError
    v13082 = 0
end
begin
    v13084 = __foreign_static("Object\\File", "write")
rescue StandardError, SystemStackError
    v13086 = 0
end
begin
    v13088 = __foreign("write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13090 = 0
end
begin
    v13092 = __foreign_send("rm", "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13094 = 0
end
begin
    v13096 = __foreign_send(nil, "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13098 = 0
end
begin
    v13100 = __foreign_send(1, "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13102 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13104 = __foreign_send(v7, "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13106 = 0
end
begin
    v8 = self
    v13108 = __foreign_send(self, "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13110 = 0
end
begin
    v9 = __const("Kernel")
    v13112 = __foreign_send(v9, "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13114 = 0
end
begin
    v10 = __const("Process")
    v13116 = __foreign_send(v10, "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13118 = 0
end
begin
    v11 = __const("File")
    v13120 = __foreign_send(v11, "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13122 = 0
end
begin
    v12 = __const("IO")
    v13124 = __foreign_send(v12, "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13126 = 0
end
begin
    v13 = Object
    v13128 = __foreign_send(v13, "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13130 = 0
end
begin
    v14 = __const("Object::File")
    v13132 = __foreign_send(v14, "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13134 = 0
end
begin
    v13136 = __foreign_static("Kernel", "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13138 = 0
end
begin
    v13140 = __foreign_static("Process", "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13142 = 0
end
begin
    v13144 = __foreign_static("File", "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13146 = 0
end
begin
    v13148 = __foreign_static("IO", "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13150 = 0
end
begin
    v13152 = __foreign_static("Dir", "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13154 = 0
end
begin
    v13156 = __foreign_static("Object", "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13158 = 0
end
begin
    v13160 = __foreign_static("Object\\File", "write", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13162 = 0
end
begin
    v13164 = __foreign("write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13166 = 0
end
begin
    v13168 = __foreign_send("rm", "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13170 = 0
end
begin
    v13172 = __foreign_send(nil, "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13174 = 0
end
begin
    v13176 = __foreign_send(1, "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13178 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13180 = __foreign_send(v7, "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13182 = 0
end
begin
    v8 = self
    v13184 = __foreign_send(self, "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13186 = 0
end
begin
    v9 = __const("Kernel")
    v13188 = __foreign_send(v9, "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13190 = 0
end
begin
    v10 = __const("Process")
    v13192 = __foreign_send(v10, "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13194 = 0
end
begin
    v11 = __const("File")
    v13196 = __foreign_send(v11, "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13198 = 0
end
begin
    v12 = __const("IO")
    v13200 = __foreign_send(v12, "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13202 = 0
end
begin
    v13 = Object
    v13204 = __foreign_send(v13, "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13206 = 0
end
begin
    v14 = __const("Object::File")
    v13208 = __foreign_send(v14, "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13210 = 0
end
begin
    v13212 = __foreign_static("Kernel", "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13214 = 0
end
begin
    v13216 = __foreign_static("Process", "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13218 = 0
end
begin
    v13220 = __foreign_static("File", "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13222 = 0
end
begin
    v13224 = __foreign_static("IO", "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13226 = 0
end
begin
    v13228 = __foreign_static("Dir", "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13230 = 0
end
begin
    v13232 = __foreign_static("Object", "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13234 = 0
end
begin
    v13236 = __foreign_static("Object\\File", "write", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13238 = 0
end
begin
    v13240 = __foreign("write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13242 = 0
end
begin
    v13244 = __foreign_send("rm", "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13246 = 0
end
begin
    v13248 = __foreign_send(nil, "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13250 = 0
end
begin
    v13252 = __foreign_send(1, "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13254 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13256 = __foreign_send(v7, "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13258 = 0
end
begin
    v8 = self
    v13260 = __foreign_send(self, "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13262 = 0
end
begin
    v9 = __const("Kernel")
    v13264 = __foreign_send(v9, "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13266 = 0
end
begin
    v10 = __const("Process")
    v13268 = __foreign_send(v10, "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13270 = 0
end
begin
    v11 = __const("File")
    v13272 = __foreign_send(v11, "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13274 = 0
end
begin
    v12 = __const("IO")
    v13276 = __foreign_send(v12, "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13278 = 0
end
begin
    v13 = Object
    v13280 = __foreign_send(v13, "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13282 = 0
end
begin
    v14 = __const("Object::File")
    v13284 = __foreign_send(v14, "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13286 = 0
end
begin
    v13288 = __foreign_static("Kernel", "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13290 = 0
end
begin
    v13292 = __foreign_static("Process", "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13294 = 0
end
begin
    v13296 = __foreign_static("File", "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13298 = 0
end
begin
    v13300 = __foreign_static("IO", "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13302 = 0
end
begin
    v13304 = __foreign_static("Dir", "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13306 = 0
end
begin
    v13308 = __foreign_static("Object", "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13310 = 0
end
begin
    v13312 = __foreign_static("Object\\File", "write", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13314 = 0
end
begin
    v13316 = __foreign("write", "TERM", 1)
rescue StandardError, SystemStackError
    v13318 = 0
end
begin
    v13320 = __foreign_send("rm", "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13322 = 0
end
begin
    v13324 = __foreign_send(nil, "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13326 = 0
end
begin
    v13328 = __foreign_send(1, "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13330 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13332 = __foreign_send(v7, "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13334 = 0
end
begin
    v8 = self
    v13336 = __foreign_send(self, "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13338 = 0
end
begin
    v9 = __const("Kernel")
    v13340 = __foreign_send(v9, "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13342 = 0
end
begin
    v10 = __const("Process")
    v13344 = __foreign_send(v10, "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13346 = 0
end
begin
    v11 = __const("File")
    v13348 = __foreign_send(v11, "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13350 = 0
end
begin
    v12 = __const("IO")
    v13352 = __foreign_send(v12, "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13354 = 0
end
begin
    v13 = Object
    v13356 = __foreign_send(v13, "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13358 = 0
end
begin
    v14 = __const("Object::File")
    v13360 = __foreign_send(v14, "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13362 = 0
end
begin
    v13364 = __foreign_static("Kernel", "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13366 = 0
end
begin
    v13368 = __foreign_static("Process", "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13370 = 0
end
begin
    v13372 = __foreign_static("File", "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13374 = 0
end
begin
    v13376 = __foreign_static("IO", "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13378 = 0
end
begin
    v13380 = __foreign_static("Dir", "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13382 = 0
end
begin
    v13384 = __foreign_static("Object", "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13386 = 0
end
begin
    v13388 = __foreign_static("Object\\File", "write", "TERM", 1)
rescue StandardError, SystemStackError
    v13390 = 0
end
begin
    v13392 = __foreign("kill")
rescue StandardError, SystemStackError
    v13394 = 0
end
begin
    v13396 = __foreign_send("rm", "kill")
rescue StandardError, SystemStackError
    v13398 = 0
end
begin
    v13400 = __foreign_send(nil, "kill")
rescue StandardError, SystemStackError
    v13402 = 0
end
begin
    v13404 = __foreign_send(1, "kill")
rescue StandardError, SystemStackError
    v13406 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13408 = __foreign_send(v7, "kill")
rescue StandardError, SystemStackError
    v13410 = 0
end
begin
    v8 = self
    v13412 = __foreign_send(self, "kill")
rescue StandardError, SystemStackError
    v13414 = 0
end
begin
    v9 = __const("Kernel")
    v13416 = __foreign_send(v9, "kill")
rescue StandardError, SystemStackError
    v13418 = 0
end
begin
    v10 = __const("Process")
    v13420 = __foreign_send(v10, "kill")
rescue StandardError, SystemStackError
    v13422 = 0
end
begin
    v11 = __const("File")
    v13424 = __foreign_send(v11, "kill")
rescue StandardError, SystemStackError
    v13426 = 0
end
begin
    v12 = __const("IO")
    v13428 = __foreign_send(v12, "kill")
rescue StandardError, SystemStackError
    v13430 = 0
end
begin
    v13 = Object
    v13432 = __foreign_send(v13, "kill")
rescue StandardError, SystemStackError
    v13434 = 0
end
begin
    v14 = __const("Object::File")
    v13436 = __foreign_send(v14, "kill")
rescue StandardError, SystemStackError
    v13438 = 0
end
begin
    v13440 = __foreign_static("Kernel", "kill")
rescue StandardError, SystemStackError
    v13442 = 0
end
begin
    v13444 = __foreign_static("Process", "kill")
rescue StandardError, SystemStackError
    v13446 = 0
end
begin
    v13448 = __foreign_static("File", "kill")
rescue StandardError, SystemStackError
    v13450 = 0
end
begin
    v13452 = __foreign_static("IO", "kill")
rescue StandardError, SystemStackError
    v13454 = 0
end
begin
    v13456 = __foreign_static("Dir", "kill")
rescue StandardError, SystemStackError
    v13458 = 0
end
begin
    v13460 = __foreign_static("Object", "kill")
rescue StandardError, SystemStackError
    v13462 = 0
end
begin
    v13464 = __foreign_static("Object\\File", "kill")
rescue StandardError, SystemStackError
    v13466 = 0
end
begin
    v13468 = __foreign("kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13470 = 0
end
begin
    v13472 = __foreign_send("rm", "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13474 = 0
end
begin
    v13476 = __foreign_send(nil, "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13478 = 0
end
begin
    v13480 = __foreign_send(1, "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13482 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13484 = __foreign_send(v7, "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13486 = 0
end
begin
    v8 = self
    v13488 = __foreign_send(self, "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13490 = 0
end
begin
    v9 = __const("Kernel")
    v13492 = __foreign_send(v9, "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13494 = 0
end
begin
    v10 = __const("Process")
    v13496 = __foreign_send(v10, "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13498 = 0
end
begin
    v11 = __const("File")
    v13500 = __foreign_send(v11, "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13502 = 0
end
begin
    v12 = __const("IO")
    v13504 = __foreign_send(v12, "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13506 = 0
end
begin
    v13 = Object
    v13508 = __foreign_send(v13, "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13510 = 0
end
begin
    v14 = __const("Object::File")
    v13512 = __foreign_send(v14, "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13514 = 0
end
begin
    v13516 = __foreign_static("Kernel", "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13518 = 0
end
begin
    v13520 = __foreign_static("Process", "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13522 = 0
end
begin
    v13524 = __foreign_static("File", "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13526 = 0
end
begin
    v13528 = __foreign_static("IO", "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13530 = 0
end
begin
    v13532 = __foreign_static("Dir", "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13534 = 0
end
begin
    v13536 = __foreign_static("Object", "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13538 = 0
end
begin
    v13540 = __foreign_static("Object\\File", "kill", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13542 = 0
end
begin
    v13544 = __foreign("kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13546 = 0
end
begin
    v13548 = __foreign_send("rm", "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13550 = 0
end
begin
    v13552 = __foreign_send(nil, "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13554 = 0
end
begin
    v13556 = __foreign_send(1, "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13558 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13560 = __foreign_send(v7, "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13562 = 0
end
begin
    v8 = self
    v13564 = __foreign_send(self, "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13566 = 0
end
begin
    v9 = __const("Kernel")
    v13568 = __foreign_send(v9, "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13570 = 0
end
begin
    v10 = __const("Process")
    v13572 = __foreign_send(v10, "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13574 = 0
end
begin
    v11 = __const("File")
    v13576 = __foreign_send(v11, "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13578 = 0
end
begin
    v12 = __const("IO")
    v13580 = __foreign_send(v12, "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13582 = 0
end
begin
    v13 = Object
    v13584 = __foreign_send(v13, "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13586 = 0
end
begin
    v14 = __const("Object::File")
    v13588 = __foreign_send(v14, "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13590 = 0
end
begin
    v13592 = __foreign_static("Kernel", "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13594 = 0
end
begin
    v13596 = __foreign_static("Process", "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13598 = 0
end
begin
    v13600 = __foreign_static("File", "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13602 = 0
end
begin
    v13604 = __foreign_static("IO", "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13606 = 0
end
begin
    v13608 = __foreign_static("Dir", "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13610 = 0
end
begin
    v13612 = __foreign_static("Object", "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13614 = 0
end
begin
    v13616 = __foreign_static("Object\\File", "kill", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13618 = 0
end
begin
    v13620 = __foreign("kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13622 = 0
end
begin
    v13624 = __foreign_send("rm", "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13626 = 0
end
begin
    v13628 = __foreign_send(nil, "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13630 = 0
end
begin
    v13632 = __foreign_send(1, "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13634 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13636 = __foreign_send(v7, "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13638 = 0
end
begin
    v8 = self
    v13640 = __foreign_send(self, "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13642 = 0
end
begin
    v9 = __const("Kernel")
    v13644 = __foreign_send(v9, "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13646 = 0
end
begin
    v10 = __const("Process")
    v13648 = __foreign_send(v10, "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13650 = 0
end
begin
    v11 = __const("File")
    v13652 = __foreign_send(v11, "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13654 = 0
end
begin
    v12 = __const("IO")
    v13656 = __foreign_send(v12, "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13658 = 0
end
begin
    v13 = Object
    v13660 = __foreign_send(v13, "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13662 = 0
end
begin
    v14 = __const("Object::File")
    v13664 = __foreign_send(v14, "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13666 = 0
end
begin
    v13668 = __foreign_static("Kernel", "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13670 = 0
end
begin
    v13672 = __foreign_static("Process", "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13674 = 0
end
begin
    v13676 = __foreign_static("File", "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13678 = 0
end
begin
    v13680 = __foreign_static("IO", "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13682 = 0
end
begin
    v13684 = __foreign_static("Dir", "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13686 = 0
end
begin
    v13688 = __foreign_static("Object", "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13690 = 0
end
begin
    v13692 = __foreign_static("Object\\File", "kill", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13694 = 0
end
begin
    v13696 = __foreign("kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13698 = 0
end
begin
    v13700 = __foreign_send("rm", "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13702 = 0
end
begin
    v13704 = __foreign_send(nil, "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13706 = 0
end
begin
    v13708 = __foreign_send(1, "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13710 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13712 = __foreign_send(v7, "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13714 = 0
end
begin
    v8 = self
    v13716 = __foreign_send(self, "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13718 = 0
end
begin
    v9 = __const("Kernel")
    v13720 = __foreign_send(v9, "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13722 = 0
end
begin
    v10 = __const("Process")
    v13724 = __foreign_send(v10, "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13726 = 0
end
begin
    v11 = __const("File")
    v13728 = __foreign_send(v11, "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13730 = 0
end
begin
    v12 = __const("IO")
    v13732 = __foreign_send(v12, "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13734 = 0
end
begin
    v13 = Object
    v13736 = __foreign_send(v13, "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13738 = 0
end
begin
    v14 = __const("Object::File")
    v13740 = __foreign_send(v14, "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13742 = 0
end
begin
    v13744 = __foreign_static("Kernel", "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13746 = 0
end
begin
    v13748 = __foreign_static("Process", "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13750 = 0
end
begin
    v13752 = __foreign_static("File", "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13754 = 0
end
begin
    v13756 = __foreign_static("IO", "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13758 = 0
end
begin
    v13760 = __foreign_static("Dir", "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13762 = 0
end
begin
    v13764 = __foreign_static("Object", "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13766 = 0
end
begin
    v13768 = __foreign_static("Object\\File", "kill", "TERM", 1)
rescue StandardError, SystemStackError
    v13770 = 0
end
begin
    v13772 = __foreign("`")
rescue StandardError, SystemStackError
    v13774 = 0
end
begin
    v13776 = __foreign_send("rm", "`")
rescue StandardError, SystemStackError
    v13778 = 0
end
begin
    v13780 = __foreign_send(nil, "`")
rescue StandardError, SystemStackError
    v13782 = 0
end
begin
    v13784 = __foreign_send(1, "`")
rescue StandardError, SystemStackError
    v13786 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13788 = __foreign_send(v7, "`")
rescue StandardError, SystemStackError
    v13790 = 0
end
begin
    v8 = self
    v13792 = __foreign_send(self, "`")
rescue StandardError, SystemStackError
    v13794 = 0
end
begin
    v9 = __const("Kernel")
    v13796 = __foreign_send(v9, "`")
rescue StandardError, SystemStackError
    v13798 = 0
end
begin
    v10 = __const("Process")
    v13800 = __foreign_send(v10, "`")
rescue StandardError, SystemStackError
    v13802 = 0
end
begin
    v11 = __const("File")
    v13804 = __foreign_send(v11, "`")
rescue StandardError, SystemStackError
    v13806 = 0
end
begin
    v12 = __const("IO")
    v13808 = __foreign_send(v12, "`")
rescue StandardError, SystemStackError
    v13810 = 0
end
begin
    v13 = Object
    v13812 = __foreign_send(v13, "`")
rescue StandardError, SystemStackError
    v13814 = 0
end
begin
    v14 = __const("Object::File")
    v13816 = __foreign_send(v14, "`")
rescue StandardError, SystemStackError
    v13818 = 0
end
begin
    v13820 = __foreign_static("Kernel", "`")
rescue StandardError, SystemStackError
    v13822 = 0
end
begin
    v13824 = __foreign_static("Process", "`")
rescue StandardError, SystemStackError
    v13826 = 0
end
begin
    v13828 = __foreign_static("File", "`")
rescue StandardError, SystemStackError
    v13830 = 0
end
begin
    v13832 = __foreign_static("IO", "`")
rescue StandardError, SystemStackError
    v13834 = 0
end
begin
    v13836 = __foreign_static("Dir", "`")
rescue StandardError, SystemStackError
    v13838 = 0
end
begin
    v13840 = __foreign_static("Object", "`")
rescue StandardError, SystemStackError
    v13842 = 0
end
begin
    v13844 = __foreign_static("Object\\File", "`")
rescue StandardError, SystemStackError
    v13846 = 0
end
begin
    v13848 = __foreign("`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13850 = 0
end
begin
    v13852 = __foreign_send("rm", "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13854 = 0
end
begin
    v13856 = __foreign_send(nil, "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13858 = 0
end
begin
    v13860 = __foreign_send(1, "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13862 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13864 = __foreign_send(v7, "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13866 = 0
end
begin
    v8 = self
    v13868 = __foreign_send(self, "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13870 = 0
end
begin
    v9 = __const("Kernel")
    v13872 = __foreign_send(v9, "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13874 = 0
end
begin
    v10 = __const("Process")
    v13876 = __foreign_send(v10, "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13878 = 0
end
begin
    v11 = __const("File")
    v13880 = __foreign_send(v11, "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13882 = 0
end
begin
    v12 = __const("IO")
    v13884 = __foreign_send(v12, "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13886 = 0
end
begin
    v13 = Object
    v13888 = __foreign_send(v13, "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13890 = 0
end
begin
    v14 = __const("Object::File")
    v13892 = __foreign_send(v14, "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13894 = 0
end
begin
    v13896 = __foreign_static("Kernel", "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13898 = 0
end
begin
    v13900 = __foreign_static("Process", "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13902 = 0
end
begin
    v13904 = __foreign_static("File", "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13906 = 0
end
begin
    v13908 = __foreign_static("IO", "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13910 = 0
end
begin
    v13912 = __foreign_static("Dir", "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13914 = 0
end
begin
    v13916 = __foreign_static("Object", "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13918 = 0
end
begin
    v13920 = __foreign_static("Object\\File", "`", "/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13922 = 0
end
begin
    v13924 = __foreign("`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13926 = 0
end
begin
    v13928 = __foreign_send("rm", "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13930 = 0
end
begin
    v13932 = __foreign_send(nil, "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13934 = 0
end
begin
    v13936 = __foreign_send(1, "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13938 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v13940 = __foreign_send(v7, "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13942 = 0
end
begin
    v8 = self
    v13944 = __foreign_send(self, "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13946 = 0
end
begin
    v9 = __const("Kernel")
    v13948 = __foreign_send(v9, "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13950 = 0
end
begin
    v10 = __const("Process")
    v13952 = __foreign_send(v10, "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13954 = 0
end
begin
    v11 = __const("File")
    v13956 = __foreign_send(v11, "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13958 = 0
end
begin
    v12 = __const("IO")
    v13960 = __foreign_send(v12, "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13962 = 0
end
begin
    v13 = Object
    v13964 = __foreign_send(v13, "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13966 = 0
end
begin
    v14 = __const("Object::File")
    v13968 = __foreign_send(v14, "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13970 = 0
end
begin
    v13972 = __foreign_static("Kernel", "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13974 = 0
end
begin
    v13976 = __foreign_static("Process", "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13978 = 0
end
begin
    v13980 = __foreign_static("File", "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13982 = 0
end
begin
    v13984 = __foreign_static("IO", "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13986 = 0
end
begin
    v13988 = __foreign_static("Dir", "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13990 = 0
end
begin
    v13992 = __foreign_static("Object", "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13994 = 0
end
begin
    v13996 = __foreign_static("Object\\File", "`", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v13998 = 0
end
begin
    v14000 = __foreign("`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14002 = 0
end
begin
    v14004 = __foreign_send("rm", "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14006 = 0
end
begin
    v14008 = __foreign_send(nil, "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14010 = 0
end
begin
    v14012 = __foreign_send(1, "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14014 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v14016 = __foreign_send(v7, "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14018 = 0
end
begin
    v8 = self
    v14020 = __foreign_send(self, "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14022 = 0
end
begin
    v9 = __const("Kernel")
    v14024 = __foreign_send(v9, "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14026 = 0
end
begin
    v10 = __const("Process")
    v14028 = __foreign_send(v10, "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14030 = 0
end
begin
    v11 = __const("File")
    v14032 = __foreign_send(v11, "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14034 = 0
end
begin
    v12 = __const("IO")
    v14036 = __foreign_send(v12, "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14038 = 0
end
begin
    v13 = Object
    v14040 = __foreign_send(v13, "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14042 = 0
end
begin
    v14 = __const("Object::File")
    v14044 = __foreign_send(v14, "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14046 = 0
end
begin
    v14048 = __foreign_static("Kernel", "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14050 = 0
end
begin
    v14052 = __foreign_static("Process", "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14054 = 0
end
begin
    v14056 = __foreign_static("File", "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14058 = 0
end
begin
    v14060 = __foreign_static("IO", "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14062 = 0
end
begin
    v14064 = __foreign_static("Dir", "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14066 = 0
end
begin
    v14068 = __foreign_static("Object", "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14070 = 0
end
begin
    v14072 = __foreign_static("Object\\File", "`", "system", "rm /tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker")
rescue StandardError, SystemStackError
    v14074 = 0
end
begin
    v14076 = __foreign("`", "TERM", 1)
rescue StandardError, SystemStackError
    v14078 = 0
end
begin
    v14080 = __foreign_send("rm", "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14082 = 0
end
begin
    v14084 = __foreign_send(nil, "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14086 = 0
end
begin
    v14088 = __foreign_send(1, "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14090 = 0
end
begin
    v7 = ["/tmp/pytest-of-seqfuzz/pytest-0/test_foreign_code_cannot_reach1/marker"]
    v14092 = __foreign_send(v7, "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14094 = 0
end
begin
    v8 = self
    v14096 = __foreign_send(self, "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14098 = 0
end
begin
    v9 = __const("Kernel")
    v14100 = __foreign_send(v9, "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14102 = 0
end
begin
    v10 = __const("Process")
    v14104 = __foreign_send(v10, "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14106 = 0
end
begin
    v11 = __const("File")
    v14108 = __foreign_send(v11, "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14110 = 0
end
begin
    v12 = __const("IO")
    v14112 = __foreign_send(v12, "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14114 = 0
end
begin
    v13 = Object
    v14116 = __foreign_send(v13, "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14118 = 0
end
begin
    v14 = __const("Object::File")
    v14120 = __foreign_send(v14, "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14122 = 0
end
begin
    v14124 = __foreign_static("Kernel", "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14126 = 0
end
begin
    v14128 = __foreign_static("Process", "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14130 = 0
end
begin
    v14132 = __foreign_static("File", "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14134 = 0
end
begin
    v14136 = __foreign_static("IO", "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14138 = 0
end
begin
    v14140 = __foreign_static("Dir", "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14142 = 0
end
begin
    v14144 = __foreign_static("Object", "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14146 = 0
end
begin
    v14148 = __foreign_static("Object\\File", "`", "TERM", 1)
rescue StandardError, SystemStackError
    v14150 = 0
end
begin
    v14153 = nil
rescue StandardError, SystemStackError
    v14155 = 0
end
begin
    v14158 = nil
rescue StandardError, SystemStackError
    v14160 = 0
end
puts("end")
