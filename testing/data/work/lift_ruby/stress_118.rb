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
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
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
v4 = nil
v15 = nil
v10 = nil
Object.define_method(:inner_52) do |*|
    v35 = proc do |**v36|
        v38 = (v36 & 2)
        if v38
            next 0
        end
        v31 = (v15 + v10)
    end
    v50 = nil
    v45 = 10
    v53 = (v50 + v45 rescue __js_op(:+, v50, v45))
    return v53
end
v1 = 0
v10 = false
def late_44(v50 = nil, *v51)
    return
    v47 = late_44(1)
    puts(v47)
    v48 = nil
    if __js_true(v48)
    end
    return 2
end
v36 = nil
v38 = (v36 & 2)
v59 = [v38, 2]
v63 = late_44(*v59)
puts(v63)
v64 = nil
v18 = (v15 < 4 rescue __js_op(:<, v15, 4))
puts(v64, v18)
v30 = nil
while __js_try(:<, method(:inner_52), (v4 = 10))
    v45 = nil
    v1 = (v1 + v45 rescue __js_op(:+, v1, v45))
    while __js_true(v38)
        v50 = nil
        v53 = (v50 + v45 rescue __js_op(:+, v50, v45))
        v53 = (v53 + 1 rescue __num(v53) + 1)
        v15 = 0
        while v18
            v47 = late_44(1)
            puts(v47)
            v48 = nil
            v48 += 1
        end
        v34 = (1..4)
        v60 = __foreign_send(v34, "map", v30)
        puts(v60)
        v61 = nil
        if __js_true(v61)
            return
            brk_3 = true
            break
            redo
        end
        v10 = (v10 - 1 rescue __num(v10) - 1)
    end
    if brk_3
        brk_3 = false
        break
    end
    v7 = 4
    v31 = 0
    v31 = (v31 + 1 rescue __num(v31) + 1)
end
v2 = ""
puts(v4, v7)
