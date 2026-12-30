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
def __clone(value)
    value.dup
rescue StandardError
    value
end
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
def __at(object, key)
    object[key]
rescue StandardError
    __prop(object, key)
end
def __unset(object, keys, name = nil)
    last = name.nil? ? keys.pop : nil
    keys.each { |key| object = __at(object, key) }
    if Hash === object
        object.delete(name.nil? ? last : name)
    elsif object.frozen?
        nil
    elsif !name.nil?
        ivar = :"@#{__clean(name)}"
        object.remove_instance_variable(ivar) if object.instance_variable_defined?(ivar)
    elsif Array === object && Integer === last && last.abs < object.size
        object[last] = nil
    end
    nil
end
v7 = nil
def gen_44(*)
    v46 = nil
    v48 = nil
    v51 = nil
end
def area(v59 = 2, w:)
    v57 = w
    v52 = gen_44()
    v43 = v52.each() do |v36|
        next
        redo
        v67 = nil
        v68 = v67.new()
        v69 = __clone(v68)
        v70 = __unset(v69, [], "x")
        puts(v70)
        v65 = nil
        v1 = []
        v1 = (v1 ** v65 rescue __js_op(:**, v1, v65))
        v7 = v1
        v25 = (v7 >= v67 rescue __js_op(:>=, v7, v67))
        v38 = (v36 == 2)
        v51 = nil
        puts(v51, 4)
        v9 = nil
        puts(v38, v9)
        v30 = nil
        v31 = (v30 + v25)
    end
    v67 = v43
    v60 = (v57 * v67)
    return v60
end
class Point
end
v1 = []
v10 = 0
while __js_true(3)
    v56 = method(:area)
    v56 = (v56 + 1 rescue __num(v56) + 1)
    v15 = 0
    while true
        v20 = (v15 == v10)
        if v20
            v36 = nil
            v38 = (v36 == 2)
            v51 = nil
            puts(v51, 4)
            v9 = nil
            puts(v38, v9)
            v30 = nil
            if __js_true(v30)
                brk_11 = true
                break
            end
            nxt_11 = true
            break
        end
        v34 = (1..4)
        v18 = (v34.nil? ? Point : v34)
        break unless __js_true(v18)
        v15 += 1
    end
    if brk_11
        brk_11 = false
        break
    end
    if nxt_11
        nxt_11 = false
        next
    end
    v10 = (v10 + 1 rescue __num(v10) + 1)
end
v38 = (v36 == 2)
puts(v38, v9)
v30 = nil
v2 = 0
while true
    redo
    break unless __js_true(Point)
    v52 = gen_44()
    v43 = v52.each() do |v36|
        next
        redo
        v67 = nil
        v25 = (v7 >= v67 rescue __js_op(:>=, v7, v67))
        v31 = (v30 + v25)
    end
    v67 = v43
    v68 = v67.new()
    v69 = __clone(v68)
    v70 = __unset(v69, [], "x")
    puts(v70)
    v65 = nil
    v1 = (v1 ** v65 rescue __js_op(:**, v1, v65))
    v7 = v1
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
puts(v51, 4)
v9 = nil
if v38
end
